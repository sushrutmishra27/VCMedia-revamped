import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { anatomy } from '../data';

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i = 0) => ({ pathLength: 1, opacity: 1, transition: { duration: 0.9, delay: i * 0.1, ease: 'easeInOut' } }),
};
const fade = {
  hidden: { opacity: 0, y: 6 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.1 } }),
};
const grow = {
  hidden: { scaleX: 0 },
  show: (i = 0) => ({ scaleX: 1, transition: { duration: 0.9, delay: i * 0.18, ease: [0.2, 0.7, 0.2, 1] } }),
};
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace', fontSize: 10, letterSpacing: '0.12em' } as const;
const serif = { fontFamily: 'Newsreader, Georgia, serif', letterSpacing: '-0.03em' } as const;
const T = (p: any) => <motion.text fill="currentColor" stroke="none" style={mono} variants={fade} {...p} />;

/* ---------- the six-step system ---------- */

function Foundations() {
  const rows = ['OFFER + ICP', 'COMPETITORS', 'CASE STUDIES', 'STORY + BRAND'];
  return (
    <>
      <motion.rect x="90" y="24" width="300" height="292" variants={draw} />
      <motion.path d="M90,66 H390" variants={draw} custom={1} />
      <T x="108" y="50" custom={1}>
        QUESTIONNAIRE
      </T>
      {rows.map((r, i) => (
        <g key={r}>
          <motion.rect x="108" y={90 + i * 54} width="16" height="16" variants={draw} custom={2 + i * 2} />
          <motion.path d={`M111,${98 + i * 54} l4,4 l7,-8`} stroke="var(--red)" strokeWidth="1.8" variants={draw} custom={4 + i * 2} />
          <T x="138" y={102 + i * 54} custom={2 + i * 2}>
            {r}
          </T>
          <motion.path d={`M138,${116 + i * 54} H${330 - i * 26}`} opacity=".35" variants={draw} custom={3 + i * 2} />
          <motion.path d={`M138,${126 + i * 54} H${280 - i * 14}`} opacity=".35" variants={draw} custom={3 + i * 2} />
        </g>
      ))}
    </>
  );
}

function Assets() {
  const bars = [
    { w: 300, l: 'VALUE-BASED', p: '50%' },
    { w: 150, l: 'SOCIAL PROOF', p: '25%' },
    { w: 150, l: 'CASE STUDIES', p: '25%' },
  ];
  return (
    <>
      {bars.map((b, i) => (
        <g key={b.l}>
          <T x="60" y={62 + i * 96} custom={i * 2} opacity=".7">
            {b.l}
          </T>
          <motion.rect x="60" y={74 + i * 96} width="360" height="34" opacity=".25" variants={draw} custom={i * 2} />
          <motion.rect x="60" y={74 + i * 96} width={b.w} height="34" fill={i === 0 ? 'var(--red)' : 'currentColor'} stroke="none" style={{ originX: 0 }} variants={grow} custom={i + 1} />
          <motion.text x="420" y={64 + i * 96} textAnchor="end" fill="currentColor" stroke="none" style={{ ...serif, fontSize: 26 }} variants={fade} custom={i * 2 + 2}>
            {b.p}
          </motion.text>
        </g>
      ))}
    </>
  );
}

function Profile() {
  const notes = [
    { y: 62, l: 'BANNER' },
    { y: 150, l: 'HEADLINE' },
    { y: 206, l: 'ABOUT' },
    { y: 282, l: 'FEATURED' },
  ];
  return (
    <>
      <motion.rect x="40" y="24" width="290" height="296" variants={draw} />
      <motion.rect x="40" y="24" width="290" height="76" fill="currentColor" fillOpacity=".08" variants={draw} custom={1} />
      <motion.circle cx="92" cy="100" r="28" fill="var(--coal, #0c0c0d)" variants={draw} custom={2} />
      <motion.path d="M60,148 H250 M60,160 H200" variants={draw} custom={3} />
      <motion.path d="M60,196 H306 M60,208 H306 M60,220 H240" opacity=".4" variants={draw} custom={4} />
      {[0, 1, 2].map((i) => (
        <motion.rect key={i} x={60 + i * 84} y="250" width="74" height="54" variants={draw} custom={5 + i} />
      ))}
      {notes.map((n, i) => (
        <g key={n.l}>
          <motion.path d={`M330,${n.y} H372`} stroke="var(--red)" variants={draw} custom={3 + i} />
          <motion.circle cx="330" cy={n.y} r="3" fill="var(--red)" stroke="none" variants={fade} custom={3 + i} />
          <T x="380" y={n.y + 4} custom={3 + i}>
            {n.l}
          </T>
        </g>
      ))}
    </>
  );
}

function Content() {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const on = [0, 2, 4];
  return (
    <>
      <motion.path d="M40,262 H440" variants={draw} />
      {days.map((d, i) => {
        const x = 48 + i * 80;
        const active = on.includes(i);
        return (
          <g key={d}>
            <T x={x + 32} y="284" textAnchor="middle" custom={i} opacity={active ? 1 : 0.45}>
              {d}
            </T>
            {active ? (
              <motion.g variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { delay: 0.3 + i * 0.16, duration: 0.6, ease: 'easeOut' } } }}>
                <rect x={x} y={i === 4 ? 96 : 60} width="64" height={i === 4 ? 150 : 186} fill="var(--coal, #0c0c0d)" />
                <circle cx={x + 13} cy={(i === 4 ? 96 : 60) + 15} r="6" />
                <path d={`M${x + 25},${(i === 4 ? 96 : 60) + 15} H${x + 54}`} />
                {i === 4 ? (
                  <rect x={x + 8} y="126" width="48" height="60" stroke="var(--red)" />
                ) : (
                  [0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${x + 8},${92 + k * 13} H${x + (k % 3 === 2 ? 40 : 56)}`} opacity={k === 0 ? 1 : 0.45} stroke={k === 0 ? 'var(--red)' : 'currentColor'} />)
                )}
                <path d={`M${x + 8},${228} H${x + 30}`} opacity=".45" />
              </motion.g>
            ) : (
              <motion.rect x={x} y="206" width="64" height="40" strokeDasharray="2 5" opacity=".35" variants={draw} custom={i} />
            )}
          </g>
        );
      })}
      <T x="48" y="38" custom={6} opacity=".7">
        LONG-FORM
      </T>
      <T x="208" y="38" custom={7} opacity=".7">
        LONG-FORM
      </T>
      <T x="368" y="74" custom={8} opacity=".7">
        CAROUSEL
      </T>
    </>
  );
}

function Engagement() {
  const dots = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 13; c++) {
      const d = Math.hypot(c - 6, r - 3.5);
      const hot = (c * 7 + r * 13) % 11 === 0;
      dots.push(
        <motion.circle
          key={`${r}-${c}`}
          cx={60 + c * 30}
          cy={52 + r * 32}
          r="4"
          stroke="none"
          fill={hot ? 'var(--red)' : 'currentColor'}
          variants={{ hidden: { opacity: 0.12, scale: 0.6 }, show: { opacity: hot ? 1 : 0.85, scale: 1, transition: { delay: 0.25 + d * 0.16, duration: 0.5 } } }}
        />,
      );
    }
  return (
    <>
      {[40, 90, 150].map((r, i) => (
        <motion.circle key={r} cx="240" cy="164" r={r} opacity=".25" strokeDasharray="2 5" variants={draw} custom={i * 2} />
      ))}
      {dots}
      <T x="240" y="326" textAnchor="middle" custom={10} opacity=".7">
        DEAD FOLLOWERS, BACK IN THE COMMENTS
      </T>
    </>
  );
}

function Outbound() {
  const nodes = ['ICP LIST', '6 TEMPLATES', 'LINKEDIN + EMAIL', 'FOLLOW-UPS'];
  return (
    <>
      {nodes.map((n, i) => (
        <g key={n}>
          <motion.rect x="40" y={30 + i * 64} width="190" height="40" variants={draw} custom={i * 2} />
          <T x="56" y={55 + i * 64} custom={i * 2}>
            {n}
          </T>
          {i < 3 && <motion.path d={`M135,${70 + i * 64} V${94 + i * 64}`} variants={draw} custom={i * 2 + 1} />}
          <motion.path d={`M230,${50 + i * 64} C300,${50 + i * 64} 290,160 350,160`} opacity=".4" variants={draw} custom={i * 2 + 1} />
          <path d={`M230,${50 + i * 64} C300,${50 + i * 64} 290,160 350,160`} className="flow" stroke="var(--red)" strokeWidth="1.4" />
        </g>
      ))}
      <motion.circle cx="398" cy="160" r="48" variants={draw} custom={8} />
      <motion.text x="398" y="162" textAnchor="middle" fill="currentColor" stroke="none" style={{ ...serif, fontSize: 30 }} variants={fade} custom={9}>
        3 to 5
      </motion.text>
      <T x="398" y="180" textAnchor="middle" custom={9} opacity=".7">
        CALLS / WEEK
      </T>
    </>
  );
}

const STEP = [Foundations, Assets, Profile, Content, Engagement, Outbound];
export function StepGraphic({ i }: { i: number }) {
  const G = STEP[i];
  return (
    <motion.svg key={i} viewBox="0 0 480 340" className="h-auto w-full" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} fill="none" stroke="currentColor" strokeWidth="1">
      <G />
    </motion.svg>
  );
}

/* ---------- the three outcomes ---------- */

export function OutcomeGraphic({ k }: { k: 'mql' | 'story' | 'sql' }) {
  return (
    <motion.svg viewBox="0 0 320 170" className="h-auto w-full" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} fill="none" stroke="currentColor" strokeWidth="1">
      {k === 'mql' && (
        <>
          <path d="M16,150 H304" opacity=".5" />
          {Array.from({ length: 12 }, (_, i) => {
            const h = 14 + i * i * 0.85 + (i % 3) * 5;
            return (
              <motion.rect
                key={i}
                x={22 + i * 23.5}
                y={150 - h}
                width="15"
                height={h}
                fill={i > 8 ? 'var(--red)' : 'none'}
                stroke={i > 8 ? 'none' : 'currentColor'}
                style={{ originY: 1 }}
                variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { delay: i * 0.07, duration: 0.6, ease: 'easeOut' } } }}
              />
            );
          })}
          <motion.path d="M30,128 C110,124 180,100 290,22" strokeDasharray="2 4" variants={draw} custom={8} />
        </>
      )}
      {k === 'story' && (
        <>
          <motion.circle cx="56" cy="85" r="26" variants={draw} />
          <motion.circle cx="56" cy="78" r="7" variants={draw} custom={1} />
          <motion.path d="M41,100 a15,13 0 0 1 30,0" variants={draw} custom={1} />
          {[20, 85, 150].map((y, i) => (
            <g key={y}>
              <motion.path d={`M82,85 C150,85 150,${y} 214,${y}`} opacity=".45" variants={draw} custom={2 + i} />
              <path d={`M82,85 C150,85 150,${y} 214,${y}`} className="flow" stroke="var(--red)" strokeWidth="1.3" />
            </g>
          ))}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <motion.rect x="222" y={2 + i * 57} width="34" height="50" variants={draw} custom={4 + i} />
              <motion.path d={`M256,${2 + i * 57} l22,7 v50 l-22,-7`} fill="currentColor" fillOpacity={i === 1 ? 1 : 0.1} stroke={i === 1 ? 'none' : 'currentColor'} variants={fade} custom={6 + i} />
            </g>
          ))}
        </>
      )}
      {k === 'sql' && (
        <>
          {['MQL', 'SQL', 'CUSTOMER'].map((l, i) => (
            <g key={l}>
              <motion.circle cx={50 + i * 110} cy="70" r={i === 2 ? 22 : 16} fill={i === 2 ? 'var(--red)' : 'none'} stroke={i === 2 ? 'none' : 'currentColor'} variants={fade} custom={i * 2} />
              <T x={50 + i * 110} y="122" textAnchor="middle" custom={i * 2} opacity=".7">
                {l}
              </T>
              {i < 2 && (
                <>
                  <motion.path d={`M${70 + i * 110},70 H${(i === 1 ? 134 : 140) + i * 110}`} opacity=".45" variants={draw} custom={i * 2 + 1} />
                  <path d={`M${70 + i * 110},70 H${(i === 1 ? 134 : 140) + i * 110}`} className="flow" stroke="var(--red)" strokeWidth="1.4" />
                </>
              )}
            </g>
          ))}
          <motion.path d="M262,70 l6,6 l11,-12" stroke="var(--paper)" strokeWidth="2" variants={draw} custom={5} />
          <motion.path d="M30,150 H290 M30,146 V154 M290,146 V154" opacity=".4" variants={draw} custom={6} />
        </>
      )}
    </motion.svg>
  );
}

/* ---------- service icons ---------- */

export function ServiceGlyph({ k }: { k: string }) {
  const p: Record<string, JSX.Element> = {
    content: (
      <>
        <rect x="9" y="5" width="30" height="38" />
        <path d="M15,14 H33" stroke="var(--red)" />
        <path d="M15,21 H33 M15,28 H33 M15,35 H26" />
      </>
    ),
    founder: (
      <>
        <circle cx="24" cy="18" r="7" />
        <path d="M10,42 a14,13 0 0 1 28,0" />
        <path d="M24,3 V6 M38,8 l-2,2 M10,8 l2,2" stroke="var(--red)" />
      </>
    ),
    employee: (
      <>
        <circle cx="24" cy="12" r="5" stroke="var(--red)" />
        <path d="M15,28 a9,8 0 0 1 18,0" stroke="var(--red)" />
        <circle cx="9" cy="24" r="4" />
        <path d="M2,38 a7,7 0 0 1 14,0" />
        <circle cx="39" cy="24" r="4" />
        <path d="M32,38 a7,7 0 0 1 14,0" />
        <path d="M6,44 H42" strokeDasharray="2 3" />
      </>
    ),
    seo: (
      <>
        <circle cx="20" cy="20" r="14" />
        <path d="M30,30 L44,44" />
        <path d="M13,26 V21 M20,26 V16" />
        <path d="M27,26 V12" stroke="var(--red)" />
      </>
    ),
    aeo: (
      <>
        <path d="M5,7 H43 V33 H22 L13,42 V33 H5 Z" />
        <path d="M12,16 H36 M12,23 H27" />
        <rect x="30" y="20" width="7" height="6" stroke="var(--red)" />
      </>
    ),
    gtm: (
      <>
        <path d="M6,42 C16,42 14,26 24,26 S32,10 42,10" />
        <circle cx="6" cy="42" r="2.5" />
        <path d="M42,10 V2 l-9,3.5 l9,3.5" stroke="var(--red)" />
        <circle cx="24" cy="26" r="2.5" />
      </>
    ),
    community: (
      <>
        <circle cx="24" cy="10" r="5" stroke="var(--red)" />
        <circle cx="9" cy="36" r="5" />
        <circle cx="39" cy="36" r="5" />
        <path d="M21,14 L12,32 M27,14 L36,32 M14,36 H34" />
      </>
    ),
    analytics: (
      <>
        <path d="M5,43 H43" />
        <rect x="9" y="28" width="7" height="15" />
        <rect x="20" y="20" width="7" height="23" />
        <rect x="31" y="11" width="7" height="32" stroke="var(--red)" />
        <path d="M8,18 L22,10 L36,3" strokeDasharray="2 3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 48 48" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="1">
      {p[k]}
    </svg>
  );
}

/* ---------- search and AI answers ---------- */

export function SearchGraphic() {
  const engines = ['CHATGPT', 'PERPLEXITY', 'GEMINI', 'AI OVERVIEWS'];
  return (
    <motion.svg viewBox="0 0 560 400" className="h-auto w-full" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} fill="none" stroke="currentColor" strokeWidth="1">
      <motion.rect x="20" y="16" width="520" height="46" rx="23" variants={draw} />
      <motion.circle cx="48" cy="38" r="7" variants={draw} custom={1} />
      <motion.path d="M53,43 L59,49" variants={draw} custom={1} />
      <motion.text x="74" y="43" fill="currentColor" stroke="none" style={{ ...mono, fontSize: 12 }} variants={fade} custom={2}>
        BEST TOOL FOR YOUR CATEGORY
      </motion.text>
      <rect x="296" y="29" width="1.5" height="18" fill="var(--red)" stroke="none" className="blink" />

      <T x="20" y="96" custom={3} opacity=".6">
        GOOGLE
      </T>
      {[0, 1, 2].map((i) => (
        <motion.g key={i} variants={fade} custom={4 + i}>
          <rect x="20" y={108 + i * 76} width="240" height="64" stroke={i === 0 ? 'var(--red)' : 'currentColor'} opacity={i === 0 ? 1 : 0.35} />
          <text x="34" y={134 + i * 76} fill={i === 0 ? 'var(--red)' : 'currentColor'} stroke="none" style={{ ...serif, fontSize: 22 }} opacity={i === 0 ? 1 : 0.4}>
            {i + 1}
          </text>
          <path d={`M60,${128 + i * 76} H${i === 0 ? 200 : 180 - i * 20}`} strokeWidth={i === 0 ? 2 : 1} opacity={i === 0 ? 1 : 0.4} />
          <path d={`M60,${142 + i * 76} H236 M60,${154 + i * 76} H${190 - i * 18}`} opacity=".3" />
          {i === 0 && (
            <text x="246" y="124" textAnchor="end" fill="var(--red)" stroke="none" style={mono}>
              YOU
            </text>
          )}
        </motion.g>
      ))}

      <T x="300" y="96" custom={5} opacity=".6">
        AI ANSWER
      </T>
      <motion.rect x="300" y="108" width="240" height="216" variants={draw} custom={5} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <motion.path key={k} d={`M316,${132 + k * 16} H${k % 3 === 2 ? 470 : 524}`} opacity=".3" variants={draw} custom={6 + k * 0.5} />
      ))}
      <motion.path d="M316,180 H420" stroke="var(--red)" strokeWidth="2" variants={draw} custom={9} />
      <motion.g variants={fade} custom={10}>
        <rect x="316" y="240" width="126" height="26" stroke="var(--red)" />
        <text x="326" y="257" fill="var(--red)" stroke="none" style={mono}>
          1 YOURBRAND.COM
        </text>
        <rect x="316" y="278" width="96" height="26" opacity=".35" />
        <path d="M326,291 H400" opacity=".3" />
        <rect x="424" y="278" width="80" height="26" opacity=".35" />
        <path d="M434,291 H492" opacity=".3" />
      </motion.g>
      {engines.map((e, i) => (
        <T key={e} x={300 + (i % 2) * 124} y={350 + Math.floor(i / 2) * 20} custom={11 + i} opacity=".6">
          {e}
        </T>
      ))}
      <motion.path d="M260,140 C280,140 280,253 316,253" strokeDasharray="2 4" variants={draw} custom={10} />
    </motion.svg>
  );
}

/* ---------- anatomy of a post ---------- */

const BLOCKS = [
  [92, 70],
  [84, 58],
  [66],
  [96, 88, 94, 72, 90, 60],
  [80, 46],
];

export function PostAnatomy() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return;
    const t = setInterval(() => setActive((a) => (a + 1) % anatomy.length), 2400);
    return () => clearInterval(t);
  }, [hold]);

  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16" onMouseLeave={() => setHold(false)}>
      <div className="border border-line bg-white p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-ink" />
          <div className="space-y-2">
            <div className="h-2 w-28 bg-ink" />
            <div className="h-2 w-40 bg-ink/15" />
          </div>
        </div>
        <div className="space-y-2">
          {BLOCKS.map((lines, i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => {
                setHold(true);
                setActive(i);
              }}
              onClick={() => {
                setHold(true);
                setActive(i);
              }}
              className={`relative block w-full border-l-2 py-2 pl-4 text-left transition-colors duration-300 ${active === i ? 'border-red bg-red/[0.05]' : 'border-transparent'}`}
              aria-label={anatomy[i].name}
            >
              <span className={`label absolute right-2 top-2 transition-opacity duration-300 ${active === i ? 'opacity-100 !text-red' : 'opacity-0'}`}>{anatomy[i].name}</span>
              <span className="block space-y-[7px]">
                {lines.map((w, k) => (
                  <span key={k} className={`block h-[7px] transition-colors duration-300 ${active === i ? 'bg-ink' : 'bg-ink/15'}`} style={{ width: `${w * 0.78}%` }} />
                ))}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex gap-6 border-t border-line pt-4">
          {[30, 22, 26].map((w, i) => (
            <div key={i} className="h-2 bg-ink/15" style={{ width: w * 2 }} />
          ))}
        </div>
      </div>
      <ol>
        {anatomy.map((a, i) => (
          <li key={a.name}>
            <button
              type="button"
              onMouseEnter={() => {
                setHold(true);
                setActive(i);
              }}
              onClick={() => {
                setHold(true);
                setActive(i);
              }}
              className={`flex w-full gap-5 border-t border-line py-5 text-left transition-opacity duration-300 ${active === i ? 'opacity-100' : 'opacity-40'}`}
            >
              <span className={`mt-[9px] h-2 w-2 shrink-0 rounded-full ${active === i ? 'bg-red' : 'bg-ink'}`} />
              <span>
                <span className="display block text-[1.6rem]">{a.name}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-ink/70">{a.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- weekly posting rhythm ---------- */

export function WeekCadence({ days }: { days: number[] }) {
  const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-3">
      {names.map((n, i) => {
        const on = days.includes(i);
        return (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={`flex aspect-[3/4] flex-col justify-between p-2 sm:p-3 ${on ? 'border border-ink bg-white' : 'border border-dashed border-ink/25'}`}
          >
            <span className={`label ${on ? '!text-ink' : ''}`}>{n}</span>
            {on && (
              <span className="space-y-[5px]">
                <span className="block h-[5px] w-full bg-red" />
                <span className="block h-[5px] w-4/5 bg-ink/20" />
                <span className="block h-[5px] w-full bg-ink/20" />
                <span className="block h-[5px] w-3/5 bg-ink/20" />
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
