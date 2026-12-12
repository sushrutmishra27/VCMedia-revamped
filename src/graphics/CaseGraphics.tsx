import { motion } from 'framer-motion';

const view = { once: true, amount: 0.35 } as const;
const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i = 0) => ({ pathLength: 1, opacity: 1, transition: { duration: 1.1, delay: i * 0.12, ease: 'easeInOut' } }),
};
const pop = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (i = 0) => ({ opacity: 1, scale: 1, transition: { duration: 0.45, delay: i * 0.12, ease: 'easeOut' } }),
};
const fade = {
  hidden: { opacity: 0, y: 6 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.12 } }),
};
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace', fontSize: 10, letterSpacing: '0.12em' } as const;
const serif = { fontFamily: 'Newsreader, Georgia, serif', letterSpacing: '-0.03em' } as const;

/* Virtu3D AI: three founder profiles feed one launch, which fans out into results */
export function LaunchGraphic() {
  const profiles = [70, 180, 290];
  const outs = [
    { y: 52, n: '1M+', l: 'IMPRESSIONS IN 100 DAYS' },
    { y: 137, n: '90+', l: 'DEMOS BOOKED' },
    { y: 222, n: '40+', l: 'ON THE WAITLIST' },
    { y: 307, n: '7', l: 'ENTERPRISE PILOTS' },
  ];
  return (
    <motion.svg viewBox="0 0 640 360" className="h-auto w-full" initial="hidden" whileInView="show" viewport={view} fill="none" stroke="currentColor" strokeWidth="1">
      {profiles.map((y, i) => (
        <g key={y}>
          <motion.circle cx="62" cy={y} r="24" variants={draw} custom={i} />
          <motion.circle cx="62" cy={y - 6} r="6.5" variants={draw} custom={i + 1} />
          <motion.path d={`M48,${y + 15} a14,12 0 0 1 28,0`} variants={draw} custom={i + 1} />
          <motion.path d={`M86,${y} C170,${y} 170,180 250,180`} variants={draw} custom={i + 2} opacity=".5" />
          <path d={`M86,${y} C170,${y} 170,180 250,180`} className="flow" stroke="var(--red)" strokeWidth="1.4" />
        </g>
      ))}
      <motion.text x="62" y="346" textAnchor="middle" fill="currentColor" stroke="none" style={mono} variants={fade} custom={3} opacity=".6">
        3 PROFILES
      </motion.text>
      <motion.circle cx="290" cy="180" r="40" variants={draw} custom={4} />
      <motion.circle cx="290" cy="180" r="52" variants={draw} custom={5} strokeDasharray="2 5" opacity=".5" />
      <motion.text x="290" y="184" textAnchor="middle" fill="currentColor" stroke="none" style={mono} variants={fade} custom={5}>
        LAUNCH
      </motion.text>
      {outs.map((o, i) => (
        <g key={o.y}>
          <motion.path d={`M330,180 C390,180 380,${o.y} 440,${o.y}`} variants={draw} custom={6 + i} opacity=".5" />
          <path d={`M330,180 C390,180 380,${o.y} 440,${o.y}`} className="flow" stroke="var(--red)" strokeWidth="1.4" />
          <motion.circle cx="444" cy={o.y} r="3.5" fill="var(--red)" stroke="none" variants={pop} custom={7 + i} />
          <motion.text x="458" y={o.y + 4} fill="currentColor" stroke="none" style={{ ...serif, fontSize: 30 }} variants={fade} custom={7 + i}>
            {o.n}
          </motion.text>
          <motion.text x="458" y={o.y + 22} fill="currentColor" stroke="none" style={mono} variants={fade} custom={7 + i} opacity=".6">
            {o.l}
          </motion.text>
        </g>
      ))}
    </motion.svg>
  );
}

/* Chirag: follower growth over seven months, with the Top Voice badge in month 2 */
export function GrowthCurve() {
  const curve = 'M60,300 C200,292 300,270 380,200 S540,70 600,56';
  return (
    <motion.svg viewBox="0 0 640 360" className="h-auto w-full" initial="hidden" whileInView="show" viewport={view} fill="none" stroke="currentColor" strokeWidth="1">
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity=".22" />
        </pattern>
      </defs>
      {[300, 178, 56].map((y, i) => (
        <g key={y}>
          <line x1="60" x2="600" y1={y} y2={y} opacity={i ? 0.14 : 0.6} strokeDasharray={i ? '2 5' : undefined} />
          <text x="50" y={y + 3} textAnchor="end" fill="currentColor" stroke="none" style={mono} opacity=".6">
            {['0', '5K', '10K'][i]}
          </text>
        </g>
      ))}
      {Array.from({ length: 8 }, (_, m) => (
        <g key={m}>
          <line x1={60 + (m * 540) / 7} x2={60 + (m * 540) / 7} y1="300" y2="306" opacity=".6" />
          {m > 0 && (
            <text x={60 + (m * 540) / 7} y="322" textAnchor="middle" fill="currentColor" stroke="none" style={mono} opacity=".6">
              M{m}
            </text>
          )}
        </g>
      ))}
      <motion.path d={`${curve} L600,300 L60,300 Z`} fill="url(#hatch)" stroke="none" variants={fade} custom={8} />
      <motion.path d={curve} strokeWidth="1.8" variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 2, ease: 'easeInOut' } } }} />
      <motion.g variants={fade} custom={5}>
        <line x1="214" x2="214" y1="281" y2="150" strokeDasharray="2 4" />
        <circle cx="214" cy="281" r="4" fill="var(--paper)" />
        <circle cx="214" cy="132" r="17" />
        <path d="M206,132 l5.5,5.5 l10,-11" strokeWidth="1.6" />
        <text x="240" y="129" fill="currentColor" stroke="none" style={mono}>
          TOP VOICE BADGE
        </text>
        <text x="240" y="144" fill="currentColor" stroke="none" style={mono} opacity=".6">
          MONTH 2
        </text>
      </motion.g>
      <motion.circle cx="600" cy="56" r="5" fill="var(--red)" stroke="none" variants={pop} custom={16} />
      <motion.text x="588" y="42" textAnchor="end" fill="currentColor" stroke="none" style={{ ...serif, fontSize: 30 }} variants={fade} custom={16}>
        10,000 followers
      </motion.text>
      <text x="330" y="348" textAnchor="middle" fill="currentColor" stroke="none" style={mono} opacity=".6">
        7 MONTHS, NO ADS
      </text>
    </motion.svg>
  );
}

/* Jake: 28 days, 16 booked calls, the badge on day 8 */
const OUT = [5, 7, 9, 10, 12, 14, 15, 17, 19, 20, 22, 23, 25, 27];
const INB = [18, 26];
export function Calendar28() {
  const cw = 62;
  const ch = 58;
  return (
    <motion.svg viewBox="0 0 640 360" className="h-auto w-full" initial="hidden" whileInView="show" viewport={view} fill="none" stroke="currentColor" strokeWidth="1">
      {Array.from({ length: 28 }, (_, d) => {
        const x = 24 + (d % 7) * cw;
        const y = 40 + Math.floor(d / 7) * ch;
        const day = d + 1;
        const out = OUT.includes(day);
        const inb = INB.includes(day);
        return (
          <motion.g key={d} variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: d * 0.045 } } }}>
            <rect x={x} y={y} width={cw} height={ch} opacity=".45" />
            <text x={x + 7} y={y + 15} fill="currentColor" stroke="none" style={mono} opacity=".55">
              {String(day).padStart(2, '0')}
            </text>
            {(out || inb) && (
              <motion.circle
                cx={x + cw / 2}
                cy={y + ch / 2 + 6}
                r="7"
                fill={inb ? 'var(--red)' : 'currentColor'}
                stroke="none"
                variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { delay: 0.5 + d * 0.06, type: 'spring', stiffness: 300, damping: 14 } } }}
              />
            )}
            {day === 8 && (
              <g>
                <circle cx={x + cw / 2} cy={y + ch / 2 + 6} r="11" />
                <path d={`M${x + cw / 2 - 5},${y + ch / 2 + 6} l3.5,3.5 l6.5,-7`} strokeWidth="1.5" />
              </g>
            )}
          </motion.g>
        );
      })}
      <text x="24" y="296" fill="currentColor" stroke="none" style={mono} opacity=".6">
        28 DAYS
      </text>
      <g fill="currentColor" stroke="none" style={mono}>
        <circle cx="30" cy="318" r="4.5" />
        <text x="42" y="322" opacity=".7">
          14 OUTBOUND CALLS
        </text>
        <circle cx="200" cy="318" r="4.5" fill="var(--red)" />
        <text x="212" y="322" opacity=".7">
          2 INBOUND CALLS
        </text>
        <text x="42" y="344" opacity=".7">
          TOP VOICE BADGE ON DAY 8
        </text>
      </g>
      <circle cx="30" cy="340" r="5.5" />
      <motion.g variants={fade} custom={12}>
        <line x1="486" x2="486" y1="40" y2="272" opacity=".3" />
        <text x="504" y="92" fill="currentColor" stroke="none" style={{ ...serif, fontSize: 52 }}>
          16
        </text>
        <text x="504" y="112" fill="currentColor" stroke="none" style={mono} opacity=".6">
          CALLS BOOKED
        </text>
        <text x="504" y="196" fill="var(--red)" stroke="none" style={{ ...serif, fontSize: 34 }}>
          $22,500
        </text>
        <text x="504" y="216" fill="currentColor" stroke="none" style={mono} opacity=".6">
          NEW BUSINESS
        </text>
      </motion.g>
    </motion.svg>
  );
}

export function CaseGraphic({ kind }: { kind: 'launch' | 'curve' | 'calendar' }) {
  if (kind === 'launch') return <LaunchGraphic />;
  if (kind === 'curve') return <GrowthCurve />;
  return <Calendar28 />;
}
