'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

const Calculator = dynamic(() => import('@/components/Calculator'), { ssr: false })

// ── Reveal hook ──────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, style: { opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(18px)', transition: 'opacity 0.7s ease, transform 0.7s ease' } as React.CSSProperties }
}

// ── Animated counter ──────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const started = useRef(false)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const dur = 1400
        const step = (ts: number) => {
          const p = Math.min((ts - start) / dur, 1)
          setVal(Math.round(p * target))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{val}{suffix}</span>
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '18px 48px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      background: scrolled ? 'rgba(9,9,10,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400, letterSpacing: '0.04em' }}>
        Card<span style={{ color: 'var(--em)' }}>Cost</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        {['#problem', '#calculator', '#features', '#testimonials'].map((href, i) => (
          <a key={href} href={href} style={{
            fontSize: 13, color: 'var(--dim)', transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim)')}
          >
            {['Why it matters', 'Calculator', 'Features', 'Stories'][i]}
          </a>
        ))}
      </div>
      <a href="#calculator" style={{
        fontSize: 13, fontWeight: 500, padding: '9px 22px',
        borderRadius: 100, border: '1px solid var(--border)',
        color: 'var(--white)', background: 'transparent',
        transition: 'background 0.2s, border-color 0.2s', cursor: 'pointer',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--muted)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border)' }}
      >
        Try Calculator →
      </a>
    </nav>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const r1  = useReveal(); const r2  = useReveal(); const r3  = useReveal()
  const r4  = useReveal(); const r5  = useReveal(); const r6  = useReveal()
  const r7  = useReveal(); const r8  = useReveal(); const r9  = useReveal()
  const r10 = useReveal(); const r11 = useReveal(); const r12 = useReveal()
  const r13 = useReveal(); const r14 = useReveal(); const r15 = useReveal()

  const S = (style?: React.CSSProperties): React.CSSProperties => ({
    maxWidth: 1200, margin: '0 auto', padding: '0 48px', ...style,
  })

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'grid', placeItems: 'center',
        padding: '120px 48px 80px', position: 'relative', overflow: 'hidden',
      }}>
        {/* glow */}
        <div style={{
          position: 'absolute', width: 800, height: 800, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -55%)', pointerEvents: 'none',
        }} />
        {/* grid lines */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
        }} />

        <div style={{ maxWidth: 900, textAlign: 'center', position: 'relative', zIndex: 2 }}>
          {/* badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '7px 16px', borderRadius: 100,
            border: '1px solid var(--em-dim)', background: 'rgba(16,185,129,0.05)',
            marginBottom: 36,
            animation: 'fadeUp 0.7s ease forwards',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: 'var(--em)', boxShadow: '0 0 8px var(--em)',
              animation: 'pulse 2s infinite', display: 'inline-block',
            }} />
            <span style={{ fontSize: 11, color: 'var(--em)', letterSpacing: '0.05em' }}>
              Free · No signup · Instant results
            </span>
          </div>

          <h1 style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(52px, 8vw, 100px)',
            fontWeight: 300, lineHeight: 1.0, letterSpacing: '-0.02em',
            color: 'var(--white)', marginBottom: 10,
            animation: 'fadeUp 0.7s 0.1s ease both',
          }}>
            Stop printing<br />
            <em style={{ fontStyle: 'italic', color: 'var(--em)', fontWeight: 300 }}>wasted</em> cards
          </h1>

          <p style={{
            fontSize: 16, fontWeight: 300, color: 'var(--dim)',
            maxWidth: 480, margin: '24px auto 0', lineHeight: 1.7,
            animation: 'fadeUp 0.7s 0.2s ease both',
          }}>
            Calculate exactly how much your team spends on paper business cards — and see how switching to Flax NFC cards reshapes that cost forever.
          </p>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 14, marginTop: 44,
            animation: 'fadeUp 0.7s 0.3s ease both',
          }}>
            <a href="#calculator" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '14px 30px', borderRadius: 100,
              background: 'var(--em)', color: '#04120A',
              fontSize: 14, fontWeight: 500, cursor: 'pointer',
              transition: 'opacity 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1';    e.currentTarget.style.transform = 'none' }}
            >
              Calculate my savings →
            </a>
            <a href="#features" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '14px 30px', borderRadius: 100,
              border: '1px solid var(--border)', color: 'var(--subtle)',
              fontSize: 14, fontWeight: 400, cursor: 'pointer',
              transition: 'border-color 0.2s, color 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--muted)'; e.currentTarget.style.color = 'var(--white)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--subtle)'; e.currentTarget.style.transform = 'none' }}
            >
              How it works
            </a>
          </div>

          {/* stat row */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 48, marginTop: 72, paddingTop: 48,
            borderTop: '1px solid var(--border)',
            animation: 'fadeUp 0.7s 0.45s ease both',
          }}>
            {[
              { num: <><Counter target={68} />%</>, label: 'avg savings vs paper' },
              null,
              { num: '∞',                          label: 'free profile updates' },
              null,
              { num: <><Counter target={2} />s</>,  label: 'to share via NFC tap' },
              null,
              { num: '0',                           label: 'reprints on role change' },
            ].map((item, i) =>
              item === null ? (
                <div key={i} style={{ width: 1, height: 40, background: 'var(--border)' }} />
              ) : (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 300, color: 'var(--white)', lineHeight: 1 }}>
                    {item.num}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--dim)', marginTop: 6, letterSpacing: '0.08em' }}>
                    {item.label}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section id="problem" style={{ padding: '100px 0' }}>
        <div style={S()}>
          <div ref={r1.ref} style={{ ...r1.style, marginBottom: 56 }}>
            <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>
              The hidden cost
            </p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px,4vw,54px)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--white)', marginBottom: 14 }}>
              Paper cards quietly<br /><em style={{ fontStyle: 'italic', color: 'var(--em)' }}>drain</em> your budget
            </h2>
            <p style={{ fontSize: 15, color: 'var(--dim)', maxWidth: 440, lineHeight: 1.7 }}>
              Every time a title changes, a phone updates, or a batch runs out — you pay again.
            </p>
          </div>

          <div ref={r2.ref} style={{
            ...r2.style,
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
            gap: 2, background: 'var(--border)', borderRadius: 20, overflow: 'hidden',
          }}>
            {[
              { icon: '🖨️', num: '01', title: 'Endless reprinting', body: 'Job title change? New email? Move offices? That\'s a fresh print run. At ₹350 per 100 cards, costs compound silently.' },
              { icon: '⏳', num: '02', title: 'Lost lead time',     body: '2–5 days minimum per print batch. During that window your team hands out old cards or nothing at all.' },
              { icon: '🗑️', num: '03', title: 'Zero analytics',    body: 'Once a paper card leaves your hand it\'s a black hole. No tap data, no CRM entry, no follow-up signal.' },
            ].map(item => (
              <div key={item.num} style={{
                background: 'var(--card)', padding: '40px 36px', position: 'relative', overflow: 'hidden',
              }}>
                <span style={{ fontSize: 28, marginBottom: 20, display: 'block' }}>{item.icon}</span>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 400, color: 'var(--light)', marginBottom: 12 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--dim)', lineHeight: 1.7 }}>{item.body}</p>
                <span style={{
                  fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 300, color: 'var(--muted)',
                  position: 'absolute', bottom: 24, right: 28, lineHeight: 1,
                }}>
                  {item.num}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALCULATOR ── */}
      <div id="calculator" style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
        padding: '80px 0',
      }}>
        <div style={S()}>
          <div ref={r3.ref} style={{ ...r3.style, textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>
              Live calculator
            </p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--white)', marginBottom: 10 }}>
              See your <em style={{ fontStyle: 'italic', color: 'var(--em)' }}>exact</em> numbers
            </h2>
            <p style={{ fontSize: 15, color: 'var(--dim)', maxWidth: 400, margin: '0 auto', lineHeight: 1.7 }}>
              Adjust every variable. Watch the savings update in real time.
            </p>
          </div>
          <div ref={r4.ref} style={r4.style}>
            <Calculator />
          </div>
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section id="features" style={{ padding: '100px 0' }}>
        <div style={S()}>
          <div ref={r5.ref} style={{ ...r5.style, textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>
              Why CardCost
            </p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px,4vw,54px)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--white)', marginBottom: 14 }}>
              Built for real<br /><em style={{ fontStyle: 'italic', color: 'var(--em)' }}>decisions</em>
            </h2>
            <p style={{ fontSize: 15, color: 'var(--dim)', maxWidth: 400, margin: '0 auto', lineHeight: 1.7 }}>
              Not a generic calculator — purpose-built for business card procurement decisions.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {[
              { icon: '🎯', title: 'India-first pricing',    tag: '₹ INR · local market rates', body: 'All defaults use realistic Indian market rates for print vendors and Flax NFC hardware. Change any value for your exact vendor quote.' },
              { icon: '📈', title: 'Multi-year projection',  tag: '1–10 year horizon',          body: 'See costs compound over 1–10 years. Understand the break-even point precisely — down to the decimal.' },
              { icon: '🌿', title: 'Environmental math',     tag: 'trees · batches · carbon',   body: 'Trees saved, print batches eliminated, carbon avoided. Because the cost isn\'t only financial.' },
            ].map((f, i) => {
              const r = [r6, r7, r8][i]
              return (
                <div key={f.title} ref={r.ref} style={{
                  ...r.style,
                  background: 'var(--card)', border: '1px solid var(--border)',
                  borderRadius: 20, padding: 32,
                  transition: 'border-color 0.25s, transform 0.25s',
                  transitionDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--muted)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none' }}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: 14,
                    border: '1px solid var(--border)', background: 'var(--surface)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, marginBottom: 24,
                  }}>
                    {f.icon}
                  </div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 400, color: 'var(--light)', marginBottom: 12, lineHeight: 1.2 }}>
                    {f.title}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--dim)', lineHeight: 1.7 }}>{f.body}</p>
                  <span style={{ display: 'inline-block', marginTop: 20, fontSize: 11, color: 'var(--em)', letterSpacing: '0.08em' }}>
                    {f.tag}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: '100px 0', background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ ...S(), display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div>
            <div ref={r9.ref} style={{ ...r9.style, marginBottom: 40 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>
                How it works
              </p>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(34px,4vw,50px)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--white)' }}>
                Four inputs.<br /><em style={{ fontStyle: 'italic', color: 'var(--em)' }}>Instant</em> clarity.
              </h2>
            </div>

            {[
              { n: '01', title: 'Enter your team size',     body: 'How many people need cards? From solo founders to 500-person sales teams.' },
              { n: '02', title: 'Set usage & print costs',  body: 'How many cards per person per month? What does your vendor charge per 100?' },
              { n: '03', title: 'Input Flax card pricing',  body: 'One-time hardware cost per NFC card and any annual platform subscription per seat.' },
              { n: '04', title: 'See the savings',          body: 'Cumulative chart, break-even year, total savings. No email required.' },
            ].map((step, i) => {
              const r = [r10, r11, r12, r13][i]
              return (
                <div key={step.n} ref={r.ref} style={{
                  ...r.style,
                  display: 'flex', gap: 24,
                  padding: '28px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
                  transitionDelay: `${i * 0.08}s`,
                }}
                onMouseEnter={e => { const num = e.currentTarget.querySelector('[data-num]') as HTMLElement; if (num) num.style.color = 'var(--em)' }}
                onMouseLeave={e => { const num = e.currentTarget.querySelector('[data-num]') as HTMLElement; if (num) num.style.color = 'var(--muted)' }}
                >
                  <div data-num style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 300, color: 'var(--muted)', lineHeight: 1, minWidth: 52, transition: 'color 0.3s' }}>
                    {step.n}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 500, color: 'var(--light)', marginBottom: 8 }}>{step.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--dim)', lineHeight: 1.65 }}>{step.body}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* sample visual */}
          <div ref={r14.ref} style={{
            ...r14.style,
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 24, padding: '40px 32px',
            display: 'flex', flexDirection: 'column', gap: 20,
          }}>
            <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dim)' }}>
              Sample · 50-person team · 3 years
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '16px 20px', borderRadius: 14, border: '1px solid var(--border)',
            }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--dim)' }}>Paper cards total</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 300, color: 'var(--white)' }}>₹3,78,000</div>
              </div>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>3 yrs</span>
            </div>
            <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.15em' }}>versus</div>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '16px 20px', borderRadius: 14,
              background: 'var(--em-bg)', border: '1px solid rgba(16,185,129,0.15)',
            }}>
              <div>
                <div style={{ fontSize: 12, color: '#065F46' }}>Flax NFC total</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 300, color: 'var(--em)' }}>₹1,15,000</div>
              </div>
              <span style={{ fontSize: 12, color: 'var(--em-dim)' }}>once + sub</span>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 13, color: 'var(--dim)' }}>Savings</span>
              <span style={{ fontFamily: 'var(--serif)', fontSize: 42, fontWeight: 300, color: 'var(--em)', lineHeight: 1 }}>₹2,63,000</span>
              <span style={{ fontSize: 13, color: 'var(--em-dim)' }}>69%</span>
            </div>
            <span style={{
              alignSelf: 'flex-start',
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 12px', borderRadius: 100,
              background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
              fontSize: 11, color: 'var(--em)',
            }}>
              ● Breaks even in year 1
            </span>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={{ padding: '100px 0' }}>
        <div style={S()}>
          <div ref={r15.ref} style={{ ...r15.style, textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>
              What teams say
            </p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px,4vw,54px)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--white)' }}>
              Real stories,<br /><em style={{ fontStyle: 'italic', color: 'var(--em)' }}>real savings</em>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {[
              { q: 'We were printing ₹90,000 worth of cards a year for a 60-person sales team. The calculator showed us we\'d save ₹2.1L over three years. We switched in a week.', name: 'Rahul Sharma', role: 'VP Sales, TechCorp India', initials: 'RS', bg: '#1A1F2E', col: '#60A5FA' },
              { q: 'We rebranded twice in two years. The reprint costs were brutal. Now a rebrand is just updating our Flax profile. Zero waste, zero wait.',                          name: 'Priya Kapoor',  role: 'Head of Brand, Studio Flux',  initials: 'PK', bg: '#1A1A0D', col: '#D97706' },
              { q: 'The break-even calculator was the key for getting CFO sign-off. Showed payback in 14 months for our 200-person org. Decision made itself.',                       name: 'Arjun Mehta',  role: 'COO, Nexgen Ventures',         initials: 'AM', bg: '#0D1A14', col: '#34D399' },
            ].map(t => (
              <div key={t.name} style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 20, padding: 28,
              }}>
                <div style={{ color: 'var(--amber)', fontSize: 13, marginBottom: 16, letterSpacing: 3 }}>★★★★★</div>
                <p style={{ fontFamily: 'var(--serif)', fontSize: 17, fontStyle: 'italic', fontWeight: 300, color: 'var(--light)', lineHeight: 1.55, marginBottom: 20 }}>
                  "{t.q}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: '50%',
                    background: t.bg, color: t.col,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 500,
                  }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--white)' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--dim)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '120px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden',
        background: 'var(--surface)', borderTop: '1px solid var(--border)',
      }}>
        <div style={{
          position: 'absolute', width: 600, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 20 }}>
            Start saving today
          </p>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(42px,6vw,80px)', fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: 20, color: 'var(--white)' }}>
            Calculate your<br /><em style={{ fontStyle: 'italic', color: 'var(--em)' }}>exact</em> savings
          </h2>
          <p style={{ fontSize: 16, color: 'var(--dim)', maxWidth: 400, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Takes 30 seconds. No signup. No email. Just clarity.
          </p>
          <a href="#calculator" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '16px 36px', borderRadius: 100,
            background: 'var(--em)', color: '#04120A',
            fontSize: 15, fontWeight: 500, cursor: 'pointer',
            transition: 'opacity 0.2s, transform 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.opacity = '1';    e.currentTarget.style.transform = 'none' }}
          >
            Open the calculator →
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: '1px solid var(--border)', padding: '36px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--dim)' }}>
          Card<span style={{ color: 'var(--em)' }}>Cost</span>
        </div>
        <p style={{ fontSize: 12, color: 'var(--muted)' }}>© 2025 CardCost · Free tool · No data stored</p>
        <div style={{ display: 'flex', gap: 24 }}>
          {['#calculator', '#features', '#testimonials'].map((href, i) => (
            <a key={href} href={href} style={{ fontSize: 12, color: 'var(--muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--dim)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >
              {['Calculator', 'Features', 'Stories'][i]}
            </a>
          ))}
        </div>
      </footer>

      {/* global keyframes injected once */}
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:none} }
        @keyframes shimmer { 0%{background-position:0% center} 100%{background-position:200% center} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.85)} }
        @media(max-width:900px){
          nav > div:nth-child(2){display:none}
          section{padding:64px 24px !important}
          footer{flex-direction:column;gap:16px;text-align:center;padding:32px 24px}
        }
      `}</style>
    </>
  )
}
