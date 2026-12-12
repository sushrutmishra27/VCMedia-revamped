import { useEffect, useRef } from 'react';

/*
  Hero graphic. A wide field of dots (impressions) flows left to right through
  three gates. Fewer dots survive each gate, the stream narrows, and the ones
  that make it through land as booked calls in a calendar on the right.
*/

type P = { x: number; y0: number; y: number; v: number; life: number; stage: number; dead: number; r: number; hot: boolean; target: number };

const GATES = [0.3, 0.5, 0.68];
const SURVIVE = [0.42, 0.45, 0.5];
const LABELS = ['Impressions', 'Profile visits', 'Conversations', 'Calls booked'];
const COLS = 5;
const ROWS = 4;

export default function PipelineField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0;
    let H = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cells = new Array(COLS * ROWS).fill(0); // 0 empty, >0 fill time
    let filled = 0;
    let resetAt = 0;
    let ps: P[] = [];

    const band = (x: number) => {
      // half-height of the stream at a given x (fraction of H)
      const t = Math.min(1, Math.max(0, (x - 0.04) / (GATES[2] - 0.04)));
      return 0.4 - 0.31 * (t * t * (3 - 2 * t));
    };

    const spawn = (p: P, anywhere = false) => {
      p.x = anywhere ? Math.random() * 0.3 : -0.02 - Math.random() * 0.05;
      p.y0 = Math.random() * 2 - 1;
      p.v = 0.0011 + Math.random() * 0.0012;
      p.stage = 0;
      p.dead = 0;
      p.life = 1;
      p.r = 0.9 + Math.random() * 0.9;
      p.hot = false;
      p.target = -1;
      p.y = 0.5;
      return p;
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(520, Math.max(170, W * 0.42)));
      ps = Array.from({ length: n }, () => spawn({} as P, true));
    };

    const grid = () => {
      const gw = Math.min(W * 0.2, 210);
      const cw = gw / COLS;
      const gh = cw * ROWS;
      const gx = W - gw - Math.max(18, W * 0.035);
      const gy = H * 0.5 - gh / 2;
      return { gx, gy, cw, gw, gh };
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const small = W < 620;
      const { gx, gy, cw, gw, gh } = grid();
      const cy = H * 0.5;

      // envelope lines
      ctx.strokeStyle = 'rgba(12,12,13,0.10)';
      ctx.lineWidth = 1;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const x = 0.02 + (i / 60) * (GATES[2] + 0.02);
          const y = cy + s * band(x) * H * 1.06;
          if (i === 0) ctx.moveTo(x * W, y);
          else ctx.lineTo(x * W, y);
        }
        ctx.stroke();
      }

      // gates
      ctx.font = `${small ? 9 : 10.5}px "Geist Mono", ui-monospace, monospace`;
      ctx.textBaseline = 'alphabetic';
      GATES.forEach((g, i) => {
        const x = g * W;
        const h = band(g) * H * 1.06 + 18;
        ctx.strokeStyle = 'rgba(12,12,13,0.55)';
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.moveTo(x, cy - h);
        ctx.lineTo(x, cy + h);
        ctx.stroke();
        ctx.setLineDash([]);
        // ticks
        ctx.beginPath();
        ctx.moveTo(x - 5, cy - h);
        ctx.lineTo(x + 5, cy - h);
        ctx.moveTo(x - 5, cy + h);
        ctx.lineTo(x + 5, cy + h);
        ctx.stroke();
        ctx.fillStyle = 'rgba(12,12,13,0.62)';
        const label = LABELS[i + 1].toUpperCase();
        if (i < 2) {
          ctx.textAlign = 'center';
          ctx.fillText(label, x, small && i === 1 ? cy - h - 12 : cy + h + 20);
        }
      });
      ctx.fillStyle = 'rgba(12,12,13,0.62)';
      ctx.textAlign = 'left';
      ctx.fillText(LABELS[0].toUpperCase(), Math.max(14, W * 0.035), small ? 22 : H - 18);

      // connector from last gate to calendar
      ctx.strokeStyle = 'rgba(12,12,13,0.18)';
      ctx.beginPath();
      ctx.moveTo(GATES[2] * W, cy);
      ctx.lineTo(gx - 10, cy);
      ctx.stroke();

      // calendar
      ctx.strokeStyle = 'rgba(12,12,13,0.5)';
      ctx.lineWidth = 1;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const x = gx + c * cw;
          const y = gy + r * cw;
          if (cells[i]) {
            const a = Math.min(1, (t - cells[i]) / 350);
            ctx.fillStyle = `rgba(229,37,27,${a})`;
            ctx.fillRect(x + 3, y + 3, cw - 6, cw - 6);
          }
          ctx.strokeRect(x + 0.5, y + 0.5, cw - 1, cw - 1);
        }
      }
      ctx.fillStyle = 'rgba(12,12,13,0.62)';
      ctx.textAlign = 'left';
      ctx.fillText(LABELS[3].toUpperCase(), gx, gy + gh + 20);
      ctx.fillStyle = '#E5251B';
      ctx.textAlign = 'right';
      ctx.fillText(String(filled).padStart(2, '0'), gx + gw, gy - 10);
      // dimension line above calendar
      ctx.strokeStyle = 'rgba(12,12,13,0.3)';
      ctx.beginPath();
      ctx.moveTo(gx, gy - 14);
      ctx.lineTo(gx + gw - 26, gy - 14);
      ctx.moveTo(gx, gy - 18);
      ctx.lineTo(gx, gy - 10);
      ctx.stroke();

      if (resetAt && t > resetAt) {
        cells.fill(0);
        filled = 0;
        resetAt = 0;
      }

      // particles
      for (const p of ps) {
        if (!reduce) p.x += p.v;
        if (p.dead) {
          p.life -= 0.03;
          if (p.life <= 0) spawn(p);
        } else if (p.stage < 3 && p.x >= GATES[p.stage]) {
          if (Math.random() > SURVIVE[p.stage]) p.dead = 1;
          else {
            p.stage++;
            if (p.stage === 3) {
              p.hot = true;
              const free: number[] = [];
              cells.forEach((v, i) => !v && free.push(i));
              p.target = free.length ? free[(Math.random() * free.length) | 0] : -1;
              if (p.target < 0) p.dead = 1;
            }
          }
        }
        const b = band(Math.min(p.x, GATES[2]));
        let px = p.x * W;
        let py = cy + p.y0 * b * H;
        if (p.hot && p.target >= 0) {
          const tx = gx + (p.target % COLS) * cw + cw / 2;
          const ty = gy + Math.floor(p.target / COLS) * cw + cw / 2;
          const k = Math.min(1, (p.x - GATES[2]) / (tx / W - GATES[2]));
          const e = k * k * (3 - 2 * k);
          py = py + (ty - py) * e;
          px = GATES[2] * W + (tx - GATES[2] * W) * k;
          if (k >= 1) {
            if (!cells[p.target]) {
              cells[p.target] = t;
              filled++;
              if (filled >= COLS * ROWS) resetAt = t + 2600;
            }
            spawn(p);
            continue;
          }
        }
        const a = p.life * (p.hot ? 1 : 0.28 + p.stage * 0.24);
        ctx.fillStyle = p.hot ? `rgba(229,37,27,${a})` : `rgba(12,12,13,${a})`;
        ctx.beginPath();
        ctx.arc(px, py, p.hot ? 2.4 : p.r + p.stage * 0.25, 0, 6.2832);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    if (reduce) {
      for (let i = 0; i < 400; i++) ps.forEach((p) => (p.x += p.v * 3));
      draw(0);
    } else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="block h-[300px] w-full sm:h-[380px] md:h-[440px]" aria-label="Impressions narrowing through profile visits and conversations into booked calls" role="img" />;
}
