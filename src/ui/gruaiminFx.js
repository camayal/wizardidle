// Wizard Idle - the gruaimin pack scatters (src/gruaimin.js): when the one he saw dies, the hidden ones drop from the tree tops and run off to the right
// (author, 2026-12-11). Drawn on the enemy's canvas, one sprite per runner at its art size (the gruaimin is a small creature on a 32x32 canvas).
// Not drawn (simulation, page in the background): `done` at once.
import { ui, run } from '../runtime.js';
import * as loop from '../loop.js';
import { art } from '../media.js';
import { npcCanvas, pixelContext, withImage } from './render.js';

const FALL_FRAMES = 4, LIFT = 46;      // frames to drop from the trees; how high above the ground they start (sprite px)

export function playScatter(n, done) {
    if (!n || run.simulation || !document.hasFocus()) return done();
    loop.freezeGame();
    withImage('npc', art('gruaimin1'), (img) => {
        const unit = ui.charWidth / 32, size = ui.charWidth, ground = ui.headLevel;
        const W = npcCanvas.width = npcCanvas.offsetWidth;
        npcCanvas.height = npcCanvas.offsetHeight;
        const ctx = pixelContext(npcCanvas);
        const dir = (ui.facing || 1) < 0 ? -1 : 1;      // the enemy's canvas is mirrored in a fight walked right to left: "right" on screen is then left on it
        // spread over the scene's middle and right, each a little later and a little faster than the next
        const runners = Array.from({ length: n }, (_, i) => ({ x: W * (0.3 + 0.6 * ((i * 7) % n) / Math.max(1, n)), delay: i % 4, speed: (9 + (i * 5) % 7) * unit, t: 0 }));
        let tick = 0;
        loop.every('gruaiminScatter', () => {
            tick++;
            ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height);
            let left = 0;
            for (const r of runners) {
                if (tick <= r.delay) { left++; continue; }
                r.t++;
                const falling = r.t <= FALL_FRAMES;
                if (!falling) r.x += dir * r.speed;
                const y = falling ? ground - LIFT * unit * (1 - r.t / FALL_FRAMES) : ground - (r.t % 2) * unit;
                if (r.x > -size && r.x < W) { left++; ctx.drawImage(img, r.x, y, size, size); }
            }
            if (!left) { loop.stop('gruaiminScatter'); ctx.clearRect(0, 0, npcCanvas.width, npcCanvas.height); loop.thawGame(); done(); }
        }, 70);
    });
}
