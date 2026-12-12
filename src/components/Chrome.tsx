import { motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY, EMAIL } from '../data';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

export function Rule() {
  return <div className="rule" aria-hidden />;
}

export function Head({ label, title, sub, center = true }: { label: string; title: ReactNode; sub?: ReactNode; center?: boolean }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="label">{label}</p>
      <h2 className="display mt-5 text-[2.3rem] sm:text-5xl md:text-[3.6rem]">{title}</h2>
      {sub && <p className={`mt-5 text-[17px] leading-relaxed text-ink/65 ${center ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>{sub}</p>}
    </Reveal>
  );
}

const links = [
  { href: '/#work', t: 'Case studies' },
  { href: '/#system', t: 'How we work' },
  { href: '/#services', t: 'Services' },
  { href: '/#about', t: 'About' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'}`}>
      <div className="shell flex h-[68px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" className="h-8 w-8" />
          <span className="text-[17px] font-semibold tracking-tight">VCMedia Labs</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[14.5px] text-ink/70 transition-colors hover:text-ink">
              {l.t}
            </a>
          ))}
          <a href="/#book" className="btn-ink !px-5 !py-2.5 !text-[14px]">
            Book a call
          </a>
        </nav>
        <button type="button" className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className={`h-px w-6 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </div>
      {open && (
        <nav className="shell flex flex-col pb-6 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display border-t border-line py-4 text-3xl">
              {l.t}
            </a>
          ))}
          <a href="/#book" onClick={() => setOpen(false)} className="btn-ink mt-4 justify-center">
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="dark relative z-10 overflow-hidden bg-coal text-paper">
      <div className="shell py-20 md:py-28">
        <p className="label !text-paper/50">Your growth starts here</p>
        <h2 className="display mt-6 max-w-4xl text-[2.6rem] sm:text-6xl md:text-7xl">
          <span className="text-paper/45">Let's turn your content into</span> predictable pipeline.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/#book" className="btn-paper">
            Book a discovery call <span aria-hidden>→</span>
          </a>
          <a href={`mailto:${EMAIL}`} className="btn border border-paper/25 text-paper hover:border-paper">
            {EMAIL}
          </a>
        </div>
      </div>
      <div className="rule" />
      <div className="shell flex flex-col gap-6 py-8 text-[14px] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="" className="h-7 w-7" />
          <span>© {new Date().getFullYear()} VCMedia Labs</span>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <a className="hover:text-paper" href="https://www.linkedin.com/company/vcmedialabs/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-paper" href="https://twitter.com/vcmedialabs" target="_blank" rel="noreferrer">
            X
          </a>
          <a className="hover:text-paper" href={CALENDLY} target="_blank" rel="noreferrer">
            Calendly
          </a>
          <a className="hover:text-paper" href={`mailto:${EMAIL}`}>
            Email
          </a>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[15.6vw] leading-[0.82] tracking-[-0.05em] text-transparent" style={{ WebkitTextStroke: '1px rgba(250,250,247,0.22)' }}>
        VCMedia Labs
      </div>
    </footer>
  );
}
