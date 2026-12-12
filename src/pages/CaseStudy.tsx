import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Head, Reveal, Rule } from '../components/Chrome';
import { cases, steps } from '../data';
import { CaseGraphic } from '../graphics/CaseGraphics';
import { PostAnatomy, StepGraphic, WeekCadence } from '../graphics/Diagrams';
import { BookCall } from './Home';

export default function CaseStudy() {
  const { slug } = useParams();
  const idx = cases.findIndex((c) => c.slug === slug);
  const c = cases[idx];

  useEffect(() => {
    if (c) document.title = `${c.cardTitle} | VCMedia Labs`;
    return () => {
      document.title = 'VCMedia Labs | Content marketing that turns into pipeline';
    };
  }, [c]);

  if (!c) return <Navigate to="/" replace />;
  const next = cases[(idx + 1) % cases.length];

  return (
    <main key={c.slug}>
      <section className="relative z-10 pt-[112px] md:pt-[140px]">
        <div className="shell">
          <Reveal>
            <Link to="/#work" className="label inline-flex items-center gap-2 transition-colors hover:!text-ink">
              <span aria-hidden>←</span> All case studies
            </Link>
            <p className="label mt-10 !text-red">
              Case study · {c.client} · {c.kicker}
            </p>
            <h1 className="display mt-6 max-w-[1040px] text-[2.2rem] sm:text-5xl md:text-[4rem]">{c.headline}</h1>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink/65">Without spending a dollar on retweets or LinkedIn ads.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
            {c.meta.map((m) => (
              <div key={m.k} className="border-b border-r border-line bg-paper px-5 py-5">
                <p className="label">{m.k}</p>
                <p className="mt-2 text-[15.5px]">{m.v}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="relative mt-6 border border-line bg-white p-5 sm:p-10 md:p-14">
            <div className="absolute -left-px -top-px h-5 w-5 border-l border-t border-ink" />
            <div className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-ink" />
            <div className="mx-auto max-w-[860px]">
              <CaseGraphic kind={c.graphic} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 py-20 md:py-28">
        <div className="shell">
          <Head center={false} label="The results" title={<>What changed <span className="text-ink/40">after working together.</span></>} />
          <div className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {c.results.map((r, i) => (
              <Reveal key={r.n + i} delay={(i % 3) * 0.08} className="border-b border-r border-line bg-paper p-7 md:p-9">
                <p className={`display text-[3rem] leading-none md:text-[3.8rem] ${i === c.results.length - 1 || i === 0 ? 'text-red' : ''}`}>{r.n}</p>
                <p className="mt-5 text-[15.5px] leading-relaxed text-ink/70">{r.t}</p>
              </Reveal>
            ))}
          </div>
          {c.pull && (
            <Reveal className="mt-12 border-l-2 border-red pl-6 md:pl-8">
              <p className="display max-w-3xl text-[1.7rem] leading-[1.2] md:text-[2.3rem]">{c.pull}</p>
            </Reveal>
          )}
        </div>
      </section>

      {c.proof.length > 0 && (
        <>
          <Rule />
          <section className="relative z-10 py-20 md:py-28">
            <div className="shell">
              <Head center={false} label="Some proof" title={<>The screenshots, <span className="text-ink/40">as they are.</span></>} />
              <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
                {c.proof.map((p) => (
                  <figure key={p.src} className="mb-5 break-inside-avoid border border-line bg-white p-2">
                    <img src={p.src} alt={p.alt} width={p.w} height={p.h} className="h-auto w-full" loading="lazy" />
                    <figcaption className="px-2 pb-1 pt-3 text-[13.5px] text-ink/65">{p.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="dark relative z-10 bg-coal text-paper">
        <div className="shell py-20 md:py-28">
          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            <Reveal>
              <p className="label !text-paper/50">Where they started</p>
              <h2 className="display mt-5 text-[2.2rem] sm:text-5xl">
                <span className="text-paper/45">Before working together,</span> the client was facing a few problems.
              </h2>
            </Reveal>
            <ul>
              {c.before.map((b, i) => (
                <Reveal key={b} delay={i * 0.06}>
                  <li className="grid grid-cols-[36px_1fr] border-t border-paper/15 py-5 text-[17px] leading-snug text-paper/85 last:border-b">
                    <span className="label !text-red">{String(i + 1).padStart(2, '0')}</span>
                    {b}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 md:py-28">
        <div className="shell">
          <Head center={false} label="What we did" title={<>The six-step process <span className="text-ink/40">behind these results.</span></>} />
          <div className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="flex flex-col border-b border-r border-line bg-paper">
                <div className="border-b border-line bg-coal p-5 text-paper">
                  <StepGraphic i={i} />
                </div>
                <div className="p-7">
                  <p className="label !text-red">Step {i + 1}</p>
                  <h3 className="display mt-3 text-[1.7rem]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Rule />

      <section className="relative z-10 py-20 md:py-28">
        <div className="shell grid gap-16 md:grid-cols-2 md:gap-20">
          <div>
            <Head center={false} label="The content rhythm" title={<>What went out <span className="text-ink/40">every week.</span></>} sub={c.cadence.intro} />
            <div className="mt-10 max-w-md">
              <WeekCadence days={c.cadence.days} />
            </div>
            <ul className="mt-8">
              {c.cadence.items.map((t) => (
                <li key={t} className="flex gap-4 border-t border-line py-4 text-[16px] text-ink/80 last:border-b">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Head center={false} label="The outbound system" title={<>How the calls <span className="text-ink/40">got booked.</span></>} sub="Content warms people up. Outbound makes sure the right ones end up on a call." />
            <ul className="mt-10">
              {c.outbound.map((t, i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <li className="grid grid-cols-[36px_1fr] border-t border-line py-5 text-[16px] leading-snug text-ink/80 last:border-b">
                    <span className="label !text-red">{String(i + 1).padStart(2, '0')}</span>
                    {t}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Rule />

      <section className="relative z-10 py-20 md:py-28">
        <div className="shell">
          <Head center={false} label="How we write what we write" title={<>Every post is built <span className="text-ink/40">in five parts.</span></>} sub="Story-led founder branding. Even when a post teaches, it carries a pinch of storytelling so it connects with the audience." />
          <div className="mt-12">
            <PostAnatomy />
          </div>
          <p className="mt-12 text-[15px] text-ink/60">
            Want every screenshot and the long version?{' '}
            <a href={c.source} target="_blank" rel="noreferrer" className="border-b border-ink/30 text-ink hover:border-red hover:text-red">
              Read the original breakdown
            </a>
          </p>
        </div>
      </section>

      <Rule />

      <section className="relative z-10 py-16 md:py-20">
        <div className="shell">
          <Link to={`/work/${next.slug}`} className="group flex flex-col justify-between gap-8 border border-line bg-paper p-8 transition-colors duration-300 hover:border-ink md:flex-row md:items-end md:p-12">
            <div>
              <p className="label">Next case study · {next.client}</p>
              <p className="display mt-4 max-w-2xl text-[2rem] md:text-[2.8rem]">{next.cardTitle}</p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/20 text-lg transition-all duration-300 group-hover:translate-x-1 group-hover:border-red group-hover:bg-red group-hover:text-paper">→</span>
          </Link>
        </div>
      </section>

      <Rule />
      <BookCall />
    </main>
  );
}
