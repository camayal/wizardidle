"""Serve the game locally for testing, telling the browser never to cache anything.

    python tools/serve.py          (then open http://localhost:8000)
    python tools/serve.py 8080     (another port)

Python's plain `python -m http.server` sends no cache rules, so browsers may keep using old
copies of the code after it changes; with this server every reload gets the files on disk.

The dev tools ask for every file of img/ or snd/ (folders included) at /__list/img and
/__list/snd, as a JSON list of paths.

The review drop lives outside the project, in the folder wizardidle-review/ next to the main
folder (beside wizardidle-old-ideas/), so nothing a session drops there can get in git's way.
It is served at /review/ from any working folder; WIZARDIDLE_REVIEW can point elsewhere.

The game's own music is plain text, songs/<name>.txt (format in src/synth.js). The Music mode lists it at
/__list/songs and saves with a POST to /songs/<name> (letters, numbers and _ only; localhost only).

The dev tools' notes box (src/dev/notes.js) can save here: a POST to /notes/<mode> (sound, art,
dev, or history for the game's texts) appends the note to docs/<mode>-notes.md. Only from this computer (localhost).
The Areas dev mode saves polygons to src/data/areas.js with a localhost-only POST to /areas/save.
Standard library only.
"""
import functools, http.server, json, math, os, re, subprocess, sys, urllib.parse

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def review_folder():
    if os.environ.get('WIZARDIDLE_REVIEW'):
        return os.environ['WIZARDIDLE_REVIEW']
    try:        # the main folder, also from a second working folder of the same repository
        common = subprocess.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'], cwd=REPO,
                                capture_output=True, text=True, check=True).stdout.strip()
        home = os.path.dirname(common)
    except (OSError, subprocess.CalledProcessError):
        home = REPO
    return os.path.join(os.path.dirname(home), 'wizardidle-review')


REVIEW = review_folder()
NOTE_FILES = ('sound', 'art', 'dev', 'history')     # history: the game's texts (Texts mode)
NOTES_HEADER = """# {title} notes

Notes saved from the dev tools' notes box ({mode} mode), newest last: the technical details
filled in by the game, then the author's comment. A later note on the same test replaces an
earlier one.
"""
HISTORY_HEADER = """# History notes

The game's texts as the author edited them in the dev tools' Texts mode, newest last: which
text, where it lives (docs/STORY.md, src/data/dreams.js, a line of the game code), then the
new text in HTML ([sprite] is an icon, {name} the wizard's name, a new line a line break).
The code is changed from here; a later note on the same text replaces an earlier one.
"""


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def translate_path(self, path):
        clean = urllib.parse.unquote(path.split('?', 1)[0].split('#', 1)[0])
        if clean.startswith('/review/'):
            parts = [x for x in clean[len('/review/'):].split('/') if x not in ('', '.', '..')]
            return os.path.join(REVIEW, *parts)
        return super().translate_path(path)

    def do_GET(self):
        if self.path in ('/__list/img', '/__list/snd', '/__list/songs'):
            top = self.path.rsplit('/', 1)[-1]
            files = []
            for root, dirs, names in os.walk(os.path.join(REPO, top)):
                dirs.sort()
                for name in sorted(names):
                    files.append(os.path.relpath(os.path.join(root, name), REPO).replace(os.sep, '/'))
            body = json.dumps(files).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self):
        mode = self.path.rsplit('/', 1)[-1]
        local = self.client_address[0] in ('127.0.0.1', '::1')
        if self.path.startswith('/songs/'):
            if not local or not re.fullmatch(r'[a-z0-9_]{1,40}', mode):
                return self.send_error(404)
            length = int(self.headers.get('Content-Length') or 0)
            if not 0 < length <= 100000:
                return self.send_error(400)
            text = self.rfile.read(length).decode('utf-8', 'replace').replace('\r\n', '\n')
            os.makedirs(os.path.join(REPO, 'songs'), exist_ok=True)
            with open(os.path.join(REPO, 'songs', mode + '.txt'), 'w', encoding='utf-8', newline='\n') as f:
                f.write(text)
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.end_headers()
            self.wfile.write(b'saved')
            return
        if self.path == '/hotspots/save':
            return self.hotspots_post(local)
        if self.path == '/areas/save':
            return self.areas_post(local)
        if self.path in ('/travel/overrides', '/travel/capture'):
            return self.travel_post(local)
        if not self.path.startswith('/notes/') or mode not in NOTE_FILES or not local:
            return self.send_error(404)
        length = int(self.headers.get('Content-Length') or 0)
        if not 0 < length <= 200000:
            return self.send_error(400)
        note = self.rfile.read(length).decode('utf-8', 'replace').replace('\r\n', '\n').strip()
        path = os.path.join(REPO, 'docs', f'{mode}-notes.md')
        new = not os.path.exists(path)
        with open(path, 'a', encoding='utf-8', newline='\n') as f:
            if new:
                f.write(HISTORY_HEADER if mode == 'history' else NOTES_HEADER.format(title=mode.capitalize(), mode=mode))
            f.write('\n```\n' + note.replace('```', "'''") + '\n```\n')
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write(b'saved')


    def hotspots_post(self, local):
        # The Hotspots mode (src/dev/hotspots.js): rewrites src/data/hotspots.js from {hotspots: {scene: [{x, y, w, h, kind, to, label}]}}.
        length = int(self.headers.get('Content-Length') or 0)
        if not local or not 0 < length <= 1000000:
            return self.send_error(400)
        data = json.loads(self.rfile.read(length).decode('utf-8')).get('hotspots', {})
        clean = {}
        for scene, spots in sorted(data.items()):
            if not re.fullmatch(r'[\w-]+', scene):
                continue
            good = [{'x': int(s['x']), 'y': int(s['y']), 'w': int(s['w']), 'h': int(s['h']),
                     'kind': re.sub(r'\W', '', str(s.get('kind', 'exit')))[:20] or 'exit',
                     'to': re.sub(r'[^\w-]', '', str(s.get('to', '')))[:60], 'label': str(s.get('label', ''))[:80]}
                    for s in spots if all(k in s for k in ('x', 'y', 'w', 'h'))]
            for g, s in zip(good, [s for s in spots if all(k in s for k in ('x', 'y', 'w', 'h'))]):
                if str(s.get('note', '')).strip():
                    g['note'] = str(s['note']).strip()[:400]       # idea spots: the author's note
            if good:
                clean[scene.lower()] = good
        target = os.path.join(REPO, 'src', 'data', 'hotspots.js')
        with open(target, encoding='utf-8') as f:
            head = f.read().split('export const')[0]
        with open(target, 'w', encoding='utf-8', newline='\n') as f:
            f.write(head + 'export const hotspots = ' + json.dumps(clean, indent=4, ensure_ascii=False) + ';\n')
        msg = 'saved %d spots in %d scenes: reload the page' % (sum(len(v) for v in clean.values()), len(clean))
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write(msg.encode('utf-8'))

    def areas_post(self, local):
        # The Areas mode (src/dev/areas.js) writes normalized polygons to src/data/areas.js.
        length = int(self.headers.get('Content-Length') or 0)
        if not local or not 0 < length <= 1000000:
            return self.send_error(400)
        try:
            payload = json.loads(self.rfile.read(length).decode('utf-8'))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return self.send_error(400, 'Invalid areas JSON')
        data = payload.get('areas') if isinstance(payload, dict) else None
        if not isinstance(data, list):
            return self.send_error(400, 'Areas must be a list')
        clean, names = [], set()
        for area in data:
            if not isinstance(area, dict):
                return self.send_error(400, 'Each area must be an object')
            name, layer, points = area.get('name'), area.get('map'), area.get('points')
            if not isinstance(name, str):
                return self.send_error(400, 'Area names must be unique, non-empty strings under 120 characters')
            name = name.strip()
            if not name or len(name) > 120 or name in names:
                return self.send_error(400, 'Area names must be unique, non-empty strings under 120 characters')
            if layer not in ('above', 'ground', 'under') or not isinstance(points, list) or len(points) > 1000:
                return self.send_error(400, f'Invalid map layer or points for area "{name}"')
            clean_points = []
            for point in points:
                if (not isinstance(point, list) or len(point) != 2 or
                        any(not isinstance(value, (int, float)) or isinstance(value, bool) or
                            not math.isfinite(value) or value < 0 or value > 1 for value in point)):
                    return self.send_error(400, f'Invalid normalized point in area "{name}"')
                clean_points.append([float(point[0]), float(point[1])])
            names.add(name)
            clean.append({'name': name, 'map': layer, 'points': clean_points})
        target = os.path.join(REPO, 'src', 'data', 'areas.js')
        tmp = target + '.tmp'
        with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
            f.write('// Wizard Idle - named map areas drawn in the dev tools (Modes > Areas).\n')
            f.write('// Points are normalized map coordinates [x, y] in the selected map layer.\n')
            f.write('export const areas = ' + json.dumps(clean, indent=4, ensure_ascii=False) + ';\n')
        os.replace(tmp, target)
        label = 'area' if len(clean) == 1 else 'areas'
        msg = f'saved {len(clean)} {label} to src/data/areas.js; reload to load the saved data'
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write(msg.encode('utf-8'))

    def travel_post(self, local):
        # The Travel mode (src/dev/travel.js): /travel/overrides writes src/data/travel.json; /travel/capture
        # writes a snapshot, docs/travel-captures/<time>-<stage>.png and .json (the picture and the verdicts).
        length = int(self.headers.get('Content-Length') or 0)
        if not local or not 0 < length <= 5000000:
            return self.send_error(400)
        data = json.loads(self.rfile.read(length).decode('utf-8'))
        if self.path.endswith('/overrides'):
            # The tool sends its whole state {base, verdicts, positions, points, kinds}; it is written as it comes (no
            # filtering) to src/data/travel.json, the old file kept in docs/travel-backups, then the graph is rebuilt.
            # Only one check: a page loaded before the last save is refused, so a stale page can never wipe newer work.
            import time
            path = os.path.join(REPO, 'src', 'data', 'travel.json')
            try:
                with open(path, encoding='utf-8') as f:
                    old = json.load(f)
            except (OSError, ValueError):
                old = {}
            if str(data.get('base', '')) != str(old.get('saved', '')):
                self.send_response(409)
                self.send_header('Content-Type', 'text/plain; charset=utf-8')
                self.end_headers()
                return self.wfile.write(b'NOT saved: the data file changed since this page loaded (another save or an older page). Reload the travel page and redo the change.')
            stamp = time.strftime('%Y-%m-%d %H:%M:%S') + '.%06d' % int(time.time() * 1000000 % 1000000)
            new = {'saved': stamp}
            for key in ('verdicts', 'positions', 'points', 'kinds', 'roads'):
                new[key] = dict(sorted(data.get(key, {}).items()))
            if old:
                folder = os.path.join(REPO, 'docs', 'travel-backups')
                os.makedirs(folder, exist_ok=True)
                with open(os.path.join(folder, 'travel-' + re.sub(r'\D', '', str(old.get('saved', 'old')))[:20] + '.json'), 'w', encoding='utf-8', newline='\n') as f:
                    json.dump(old, f, indent=1, ensure_ascii=False)
                for extra in sorted(os.listdir(folder))[:-60]:
                    os.remove(os.path.join(folder, extra))
            tmp = path + '.tmp'
            with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
                json.dump(new, f, indent=1, ensure_ascii=False)
                f.write('\n')
            os.replace(tmp, path)
            done = subprocess.run([sys.executable, os.path.join(REPO, 'tools', 'travel_graph.py')], capture_output=True, text=True)
            msg = f"saved {len(new['verdicts'])} verdicts, {len(new['positions'])} moved positions, {len(new['points'])} added points, {len(new['kinds'])} scene types, {len(new['roads'])} road links; graph " +                 ('rebuilt: reload the page' if done.returncode == 0 else 'NOT rebuilt: ' + (done.stderr or done.stdout)[-300:])
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('X-Travel-Saved', stamp)
            self.end_headers()
            return self.wfile.write(msg.encode('utf-8'))
        else:
            import base64, time
            stage = re.sub(r'\W', '', str(data.get('stage', '')))[:40] or 'map'
            folder = os.path.join(REPO, 'docs', 'travel-captures')
            os.makedirs(folder, exist_ok=True)
            name = time.strftime('%Y%m%d-%H%M%S') + '-' + stage
            png = str(data.get('png', '')).split(',', 1)[-1]
            with open(os.path.join(folder, name + '.png'), 'wb') as f:
                f.write(base64.b64decode(png))
            with open(os.path.join(folder, name + '.json'), 'w', encoding='utf-8', newline='\n') as f:
                json.dump({'stage': data.get('stage'), 'layer': data.get('layer'), 'verdicts': data.get('overrides', {})}, f, indent=2)
            msg = 'saved docs/travel-captures/' + name
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write(msg.encode('utf-8'))


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = functools.partial(NoCacheHandler, directory=REPO)
    os.makedirs(REVIEW, exist_ok=True)
    print(f'Wizard Idle on http://localhost:{port} (no caching; Ctrl+C to stop); review drop: {REVIEW}')
    http.server.ThreadingHTTPServer(('', port), handler).serve_forever()
