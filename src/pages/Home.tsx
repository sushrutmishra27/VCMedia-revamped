import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Head, Reveal, Rule } from '../components/Chrome';
import { CALENDLY, cases, clients, faq, founder, outcomes, quotes, receipts, search, services, stats, steps, whyUs } from '../data';
import { CaseGraphic } from '../graphics/CaseGraphics';
import { OutcomeGraphic, PostAnatomy, SearchGraphic, ServiceGlyph, StepGraphic } from '../graphics/Diagrams';
import PipelineField from '../graphics/PipelineField';

function Hero() {
  return (
    <section className="relative z-10 pt-[120px] md:pt-[160px]">
      <div className="shell text-center">
        <Reveal>
          <p className="label">Founder-led marketing · Employee-led marketing · SEO · AI visibility</p>
          <h1 className="display mx-auto mt-7 max-w-[1120px] text-[2.7rem] sm:text-[3.4rem] md:text-[4rem] lg:text-[5.2rem]" style={{ textWrap: 'balance' } as any}>
            <span className="text-ink/40">Turn content marketing into</span> <br className="hidden lg:block" />
            predictable MQLs and SQLs.
          </h1>
          <p className="mx-auto mt-7 max-w-[660px] text-[17px] leading-relaxed text-ink/65 md:text-[19px]">
            We run founder- and employee-led marketing on LinkedIn and X, plus SEO and AI visibility, to build your brand, scale your qualified leads pipeline, and grow your business.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#book" className="btn-ink">
              Book a discovery call <span aria-hidden>→</span>
            </a>
            <a href="#work" className="btn-line">
              See the case studies
            </a>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.15} className="shell mt-14 md:mt-20">
        <div className="relative border border-line bg-white/60">
          <PipelineField />
        </div>
      </Reveal>
    </section>
  );
}

function Clients() {
  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="shell">
        <p className="label text-center">Trusted by the industry leaders</p>
        <div className="mt-10 grid grid-cols-2 border-l border-t border-line sm:grid-cols-5">
          {clients.map((c) => (
            <div key={c.name} className={`logo-cell flex h-[112px] items-center justify-center border-b border-r border-line bg-paper px-4 md:h-[128px] ${'invert' in c ? 'logo-invert' : ''}`} title={c.name}>
              <img src={c.src} alt={c.name} className="object-contain" style={{ maxHeight: c.h, maxWidth: `min(${c.w}px, 100%)`, height: c.h, width: 'auto' }} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative z-10 py-20 md:py-28">
      <div className="shell grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <figure className="relative">
            <div className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-ink" />
            <div className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-ink" />
            <img src="/photo123.jpg" alt="Clay figures of two marketers working at their desks" className="aspect-square w-full border border-line object-cover" loading="lazy" />
          </figure>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-7">
          <p className="label">About us</p>
          <h2 className="display mt-5 text-[2.3rem] sm:text-5xl md:text-[3.6rem]">
            <span className="text-ink/40">We call ourselves</span> Growth Architects.
          </h2>
          <p className="mt-7 text-[18px] leading-[1.65] text-ink/75 md:text-[20px]">
            Think of us as the mechanics for your startup's growth machine: we slot together founder- and employee-led marketing on LinkedIn and X, content marketing, SEO and AI visibility, then fine-tune every part until leads flow and launches land.
          </p>
          <p className="mt-5 text-[18px] leading-[1.65] text-ink/75 md:text-[20px]">We sweat the details behind the scenes so you don't have to.</p>
        </Reveal>
      </div>

      <div className="shell mt-24 md:mt-32">
        <Reveal>
          <h3 className="display max-w-4xl text-[1.9rem] sm:text-4xl md:text-[2.7rem]">
            We build magnetic founder and employee brands on LinkedIn and X, and get you found on Google and in AI answers, <span className="text-ink/40">so:</span>
          </h3>
        </Reveal>
        <div className="mt-12 grid border-l border-t border-line md:grid-cols-3">
          {outcomes.map((o, i) => (
            <Reveal key={o.key} delay={i * 0.1} className="border-b border-r border-line bg-paper p-7 md:p-9">
              <div className="mb-8 text-ink">
                <OutcomeGraphic k={o.key} />
              </div>
              <h4 className="display text-[1.75rem]">{o.title}</h4>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink/65">{o.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!seen || !ref.current) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v).toLocaleString('en-US')) });
    return () => c.stop();
  }, [seen, to]);
  return (
    <span className="display block text-[2.6rem] leading-none sm:text-6xl md:text-[3.4rem] lg:text-[4.3rem]">
      <span ref={ref}>0</span>
      <span className="text-red">{suffix}</span>
    </span>
  );
}

function Stats() {
  return (
    <section className="relative z-10 pb-20 md:pb-28">
      <div className="shell">
        <p className="label">The numbers so far</p>
        <div className="mt-8 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-b border-r border-line bg-paper px-5 py-9 md:px-8 md:py-12">
              <Count to={s.value} suffix={s.suffix} />
              <p className="mt-5 text-[15.5px] text-ink/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="relative z-10 py-20 md:py-28">
      <div className="shell">
        <Head label="Case studies" title={<>Three clients. <span className="text-ink/40">What they got and exactly how we got it.</span></>} />
        <div className="mt-14 space-y-6 md:mt-20 md:space-y-8">
          {cases.map((c, i) => (
            <Reveal key={c.slug}>
              <Link to={`/work/${c.slug}`} className="group grid border border-line bg-paper transition-colors duration-300 hover:border-ink md:grid-cols-12">
                <div className={`flex items-center border-line bg-white p-5 sm:p-8 md:col-span-7 ${i % 2 ? 'md:order-2 md:border-l' : 'border-b md:border-b-0 md:border-r'} ${i % 2 ? 'border-b md:border-b-0' : ''}`}>
                  <CaseGraphic kind={c.graphic} />
                </div>
                <div className="flex flex-col justify-between p-7 md:col-span-5 md:p-10">
                  <div>
                    <p className="label">
                      {c.client} · {c.kicker}
                    </p>
                    <h3 className="display mt-5 text-[2rem] md:text-[2.5rem]">{c.cardTitle}</h3>
                    <p className="mt-4 text-[16px] leading-relaxed text-ink/65">{c.summary}</p>
                  </div>
                  <span className="mt-10 inline-flex items-center gap-3 text-[15px] font-medium">
                    Read the case study
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-300 group-hover:translate-x-1 group-hover:border-red group-hover:bg-red group-hover:text-paper">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function System() {
  const [active, setActive] = useState(0);
  return (
    <section id="system" className="dark relative z-10 bg-coal text-paper">
      <div className="shell py-24 md:py-32">
        <Reveal className="max-w-3xl">
          <p className="label !text-paper/50">How we work</p>
          <h2 className="display mt-5 text-[2.3rem] sm:text-5xl md:text-[3.6rem]">
            <span className="text-paper/45">Every result above came from</span> the same six steps.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:mt-6 md:grid-cols-2 md:gap-20">
          <div>
            {steps.map((s, i) => (
              <motion.div key={s.title} onViewportEnter={() => setActive(i)} viewport={{ margin: '-48% 0px -48% 0px' }} className="flex flex-col justify-center border-t border-paper/15 py-10 md:min-h-[58vh] md:border-0 md:py-0">
                <div className={`transition-opacity duration-500 ${active === i ? 'opacity-100' : 'md:opacity-30'}`}>
                  <p className="label !text-red">
                    Step {i + 1} of {steps.length}
                  </p>
                  <h3 className="display mt-4 text-[2.1rem] md:text-[3rem]">{s.title}</h3>
                  <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-paper/65">{s.body}</p>
                  <p className="label mt-6 inline-block border border-paper/20 px-3 py-2 !text-paper/80">{s.tag}</p>
                </div>
                <div className="mt-8 border border-paper/15 p-4 md:hidden">
                  <StepGraphic i={i} />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="hidden md:block">
            <div className="sticky top-[14vh] flex h-[72vh] flex-col justify-center">
              <div className="relative border border-paper/15 p-8">
                <div className="absolute -left-px -top-px h-4 w-4 border-l border-t border-paper" />
                <div className="absolute -bottom-px -right-px h-4 w-4 border-b border-r border-paper" />
                <StepGraphic i={active} />
              </div>
              <div className="mt-5 flex gap-2">
                {steps.map((_, i) => (
                  <span key={i} className={`h-[2px] flex-1 transition-colors duration-500 ${i <= active ? 'bg-red' : 'bg-paper/15'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="shell">
        <Head label="How we write what we write" title={<>Every post is built <span className="text-ink/40">in five parts.</span></>} sub="Our posts come out as the heroes. Each one is researched and written in your real, conversational tone, and most follow the AIDA or PAS framework of copywriting." />
        <div className="mt-14 md:mt-20">
          <PostAnatomy />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative z-10 py-20 md:py-28">
      <div className="shell">
        <Head label="Our services" title={<>What we run for you, <span className="text-ink/40">from LinkedIn to AI answers.</span></>} />
        <div className="mt-14 grid border-l border-t border-line sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={(i % 4) * 0.08} className="group border-b border-r border-line bg-paper p-7 transition-colors duration-300 hover:bg-coal hover:text-paper md:p-8">
              <ServiceGlyph k={s.key} />
              <h3 className="display mt-10 text-[1.75rem] leading-[1.1]">{s.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-paper/70">{s.desc}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#book" className="btn-ink">
            Book a discovery call <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Column({ items, y }: { items: typeof receipts; y?: MotionValue<number> }) {
  return (
    <motion.div style={y ? { y } : undefined} className="space-y-5">
      {items.map((r) => (
        <figure key={r.src} className="border border-line bg-white p-2 shadow-[0_18px_40px_-28px_rgba(12,12,13,0.45)]">
          <img src={r.src} alt={r.alt} width={r.w} height={r.h} className="h-auto w-full" loading="lazy" />
          {r.cap && <figcaption className="px-2 pb-1 pt-3 text-[13.5px] text-ink/65">{r.cap}</figcaption>}
        </figure>
      ))}
    </motion.div>
  );
}

function Proof() {
  const ref = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 768px)');
    const f = () => setWide(m.matches);
    f();
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const up = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const down = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const cols = [
    [receipts[0], receipts[2], receipts[6]],
    [receipts[1], receipts[3]],
    [receipts[4], receipts[5]],
  ];
  return (
    <section id="proof" className="relative z-10 py-20 md:py-28">
      <div className="shell">
        <Head label="What our clients say" title={<>Kind words <span className="text-ink/40">and the receipts to go with them.</span></>} />
        <div className="mt-14 grid border-l border-t border-line md:mt-20 md:grid-cols-2">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.1} className="flex flex-col justify-between border-b border-r border-line bg-paper p-8 md:p-12">
              <blockquote className="display text-[1.55rem] leading-[1.25] md:text-[1.9rem]">
                <span className="text-red">“</span>
                {q.text}
                <span className="text-red">”</span>
              </blockquote>
              <p className="mt-8 text-[15px]">
                <span className="font-medium">{q.name}</span>
                <span className="block text-ink/60">{q.role}</span>
              </p>
            </Reveal>
          ))}
        </div>
        <div ref={ref} className="mt-16 grid gap-5 md:grid-cols-3 md:py-10">
          <Column items={cols[0]} y={wide ? up : undefined} />
          <Column items={cols[1]} y={wide ? down : undefined} />
          <Column items={cols[2]} y={wide ? up : undefined} />
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-4">
          <div className="group relative mx-auto max-w-[340px] md:mx-0">
            <div className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-ink" />
            <div className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-ink" />
            <div className="overflow-hidden border border-line">
              <img src={founder.img} alt={founder.name} className="aspect-square w-full object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0" loading="lazy" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-8">
          <p className="label">The founder</p>
          <h2 className="display mt-5 text-[2.3rem] sm:text-5xl md:text-[3.6rem]">{founder.name}</h2>
          <p className="mt-6 max-w-xl text-[18px] leading-[1.65] text-ink/75 md:text-[20px]">{founder.bio}</p>
          <p className="label mt-7">{founder.does}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
            {founder.links.map((l) => (
              <a key={l.t} href={l.href} target="_blank" rel="noreferrer" className="border-b border-ink/25 pb-0.5 hover:border-red hover:text-red">
                {l.t}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Search() {
  return (
    <section id="search" className="relative z-10 py-20 md:py-28">
      <div className="shell grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <Head center={false} label="SEO and AI visibility" title={<>Seen on LinkedIn and X. <span className="text-ink/40">Found on Google and in AI answers.</span></>} sub="Founder- and employee-led content builds the trust. Search and AI answers bring in the buyers who are already looking. We run both, so one feeds the other." />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {search.map((g) => (
              <Reveal key={g.title}>
                <h3 className="display text-[1.7rem]">{g.title}</h3>
                <ul className="mt-3">
                  {g.points.map((t) => (
                    <li key={t} className="flex gap-3 border-t border-line py-3 text-[15px] leading-snug text-ink/75 last:border-b">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="relative border border-line bg-white p-4 sm:p-8">
          <div className="absolute -left-px -top-px h-5 w-5 border-l border-t border-ink" />
          <div className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-ink" />
          <SearchGraphic />
        </Reveal>
      </div>
    </section>
  );
}

function WhyAndFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="shell grid gap-16 md:grid-cols-2 md:gap-20">
        <div>
          <Head center={false} label="Why work with us" title={<>Three things <span className="text-ink/40">you get from us.</span></>} />
          <div className="mt-10">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} className="grid grid-cols-[44px_1fr] gap-2 border-t border-line py-7">
                <span className="display text-[1.9rem] text-red">{i + 1}</span>
                <div>
                  <h3 className="display text-[1.6rem] leading-[1.15]">{w.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink/65">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <Head center={false} label="FAQ" title={<>Have a question? <span className="text-ink/40">We have answers.</span></>} />
          <div className="mt-10">
            {faq.map((f, i) => (
              <div key={f.q} className="border-t border-line last:border-b">
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                  <span className="display text-[1.6rem]">{f.q}</span>
                  <span className={`relative h-4 w-4 shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45 text-red' : ''}`}>
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-current" />
                  </span>
                </button>
                <motion.div initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                  <p className="max-w-lg pb-7 text-[16px] leading-relaxed text-ink/70">{f.a}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookCall() {
  return (
    <section id="book" className="relative z-10 py-20 md:py-28">
      <div className="shell">
        <Head label="Your growth starts here" title={<>Book a free <span className="text-ink/40">discovery call.</span></>} sub="Pick a time that works. We will look at where your content and pipeline are today and what the first 90 days could look like." />
        <Reveal className="mx-auto mt-12 max-w-[1000px] border border-line bg-white">
          <iframe title="Book a discovery call with VCMedia Labs" src={`${CALENDLY}?hide_gdpr_banner=1&primary_color=e5251b`} className="h-[720px] w-full" loading="lazy" />
        </Reveal>
        <p className="mt-5 text-center text-[14.5px] text-ink/60">
          Calendar not loading?{' '}
          <a className="border-b border-ink/30 text-ink hover:border-red hover:text-red" href={CALENDLY} target="_blank" rel="noreferrer">
            Open it in a new tab
          </a>
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Clients />
      <Rule />
      <About />
      <Stats />
      <Rule />
      <Work />
      <System />
      <Search />
      <Rule />
      <Writing />
      <Rule />
      <Services />
      <Rule />
      <Proof />
      <Rule />
      <Founder />
      <Rule />
      <WhyAndFaq />
      <Rule />
      <BookCall />
    </main>
  );
}
