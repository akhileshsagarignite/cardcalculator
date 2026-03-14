'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'

// ── helpers ──────────────────────────────────────────────────────────────────
const fmtINR  = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')
const fmtC    = (n: number) => {
  if (n >= 100_000) return '₹' + (n / 100_000).toFixed(1) + 'L'
  if (n >= 1_000)   return '₹' + (n / 1_000).toFixed(1) + 'K'
  return '₹' + Math.round(n)
}
const fmtN    = (n: number) => Math.round(n).toLocaleString('en-IN')

// ── Slider ───────────────────────────────────────────────────────────────────
function Slider({
  label, min, max, step, value, display, onChange,
}: {
  label: string; min: number; max: number; step: number
  value: number; display: string; onChange: (v: number) => void
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--dim)' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--white)', fontVariantNumeric: 'tabular-nums' }}>
          {display}
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)}
        style={{
          background: `linear-gradient(to right, var(--white) ${pct}%, var(--border) ${pct}%)`,
        }}
      />
    </div>
  )
}

// ── Metric pill ───────────────────────────────────────────────────────────────
function Pill({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div style={{
      background: green ? 'var(--em-bg)' : 'var(--surface)',
      border: `1px solid ${green ? 'rgba(16,185,129,0.15)' : 'var(--border)'}`,
      borderRadius: 14, padding: '14px',
    }}>
      <div style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{
        fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 300,
        color: green ? '#34D399' : 'var(--white)', lineHeight: 1,
      }}>
        {value}
      </div>
    </div>
  )
}

// ── Custom chart tooltip ──────────────────────────────────────────────────────
const ChartTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--card)', border: '1px solid var(--border)',
      borderRadius: 12, padding: '12px 14px', fontSize: 12,
    }}>
      <p style={{ color: 'var(--dim)', marginBottom: 8, fontWeight: 500 }}>{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.fill, display: 'inline-block' }} />
          <span style={{ color: 'var(--dim)' }}>{p.name}</span>
          <span style={{ color: 'var(--white)', fontWeight: 500, marginLeft: 'auto', paddingLeft: 16 }}>
            {fmtINR(p.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function Calculator() {
  const [team,    setTeam]    = useState(25)
  const [cards,   setCards]   = useState(30)
  const [price,   setPrice]   = useState(350)
  const [years,   setYears]   = useState(3)
  const [hwCost,  setHwCost]  = useState(800)
  const [subCost, setSubCost] = useState(500)

  const d = useMemo(() => {
    const monthly     = team * cards
    const yearly      = monthly * 12
    const costPerCard = price / 100
    const yearlyCost  = yearly * costPerCard
    const totalPaper  = yearlyCost * years
    const totalCards  = yearly * years
    const totalHw     = team * hwCost
    const totalSub    = team * subCost * years
    const totalFlax   = totalHw + totalSub
    const savings     = totalPaper - totalFlax
    const savingsPct  = totalPaper > 0 ? Math.round((savings / totalPaper) * 100) : 0
    const treeSaved   = (totalCards / 115_000).toFixed(2)
    const batches     = Math.ceil(totalCards / 250)

    let breakEven: string | null = null
    const yearlyPaper2 = yearlyCost
    const yearlyFlax2  = team * subCost
    if (yearlyPaper2 > yearlyFlax2 && hwCost > 0)
      breakEven = (totalHw / (yearlyPaper2 - yearlyFlax2)).toFixed(1)

    const chart = Array.from({ length: Math.max(years, 1) }, (_, i) => ({
      name: `Yr ${i + 1}`,
      Paper: Math.round(yearlyCost * (i + 1)),
      Flax:  Math.round(totalHw + team * subCost * (i + 1)),
    }))

    return {
      monthly, yearly, yearlyCost, totalPaper, totalCards,
      totalHw, totalSub, totalFlax, savings, savingsPct,
      treeSaved, batches, breakEven, chart,
    }
  }, [team, cards, price, years, hwCost, subCost])

  const maxC = Math.max(d.totalPaper, d.totalFlax, 1)

  // ── bento cell style ─────────────────────────────────────────────────────
  const cell = (extra?: React.CSSProperties): React.CSSProperties => ({
    background: 'var(--card)', padding: 28, transition: 'background 0.2s',
    ...extra,
  })

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 3,
        background: 'var(--border)',
        borderRadius: 24,
        overflow: 'hidden',
      }}
    >
      {/* ── [1] Title ── */}
      <div style={{ ...cell(), gridColumn: 'span 7', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 150 }}>
        <div>
          <p style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>
            Live Calculator
          </p>
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 300, color: 'var(--white)', lineHeight: 1.1 }}>
            Business card<br />cost comparison
          </h3>
          <p style={{ fontSize: 13, color: 'var(--dim)', lineHeight: 1.6, marginTop: 10 }}>
            Adjust sliders to see savings update in real time.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 16 }}>
          {d.breakEven && d.savings > 0 && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 12px', borderRadius: 100,
              background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
              fontSize: 11, color: 'var(--em)',
            }}>
              ● Breaks even yr {d.breakEven}
            </span>
          )}
          <span style={{ fontSize: 11, color: 'var(--dim)' }}>
            {fmtN(d.totalCards)} total cards over period
          </span>
        </div>
      </div>

      {/* ── [2] Savings ── */}
      <div style={{
        ...cell({ background: 'var(--em-bg)' }),
        gridColumn: 'span 5',
        border: '1px solid rgba(16,185,129,0.12)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 150,
      }}>
        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--em-dim)' }}>
          Total savings with Flax
        </p>
        <div style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(32px, 4vw, 50px)',
          fontWeight: 300,
          background: 'linear-gradient(120deg, #10B981, #34D399, #10B981)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: d.savings > 0 ? 'transparent' : 'var(--dim)',
          backgroundClip: 'text',
          animation: 'shimmer 3s linear infinite',
          lineHeight: 1,
          color: d.savings > 0 ? 'transparent' : 'var(--dim)',
        }}>
          {d.savings > 0 ? fmtINR(d.savings) : '—'}
        </div>
        <p style={{ fontSize: 12, color: '#065F46', marginTop: 8 }}>
          {d.savings > 0
            ? `Flax costs ${Math.abs(d.savingsPct)}% less over ${years} yr${years > 1 ? 's' : ''}`
            : d.savings < 0 ? 'Scale up team for Flax ROI' : 'Adjust sliders'}
        </p>
      </div>

      {/* ── [3] Controls (tall) ── */}
      <div style={{ ...cell(), gridColumn: 'span 5', gridRow: 'span 2', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 18 }}>
            Paper card inputs
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Slider label="Team size" min={1} max={500} step={1} value={team} display={`${team} people`} onChange={setTeam} />
            <Slider label="Cards / person / month" min={5} max={200} step={5} value={cards} display={String(cards)} onChange={setCards} />
            <Slider label="Cost per 100 cards" min={50} max={2000} step={50} value={price} display={`₹${price}`} onChange={setPrice} />
            <Slider label="Analysis period" min={1} max={10} step={1} value={years} display={`${years} yr${years > 1 ? 's' : ''}`} onChange={setYears} />
          </div>
        </div>
        <div style={{ height: 1, background: 'var(--border)' }} />
        <div>
          <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 18 }}>
            Flax NFC card inputs
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Slider label="Hardware cost / card" min={200} max={3000} step={100} value={hwCost} display={`₹${hwCost}`} onChange={setHwCost} />
            <Slider label="Annual platform fee / person" min={0} max={2000} step={100} value={subCost} display={`₹${subCost}`} onChange={setSubCost} />
          </div>
        </div>
      </div>

      {/* ── [4] Paper metrics ── */}
      <div style={{ ...cell(), gridColumn: 'span 4' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 14 }}>
          Paper cards
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <Pill label="Monthly cards"  value={fmtN(d.monthly)} />
          <Pill label="Yearly cards"   value={fmtN(d.yearly)} />
          <Pill label="Cost / year"    value={fmtC(d.yearlyCost)} />
          <Pill label={`Total (${years}yr)`} value={fmtC(d.totalPaper)} />
        </div>
      </div>

      {/* ── [5] Flax metrics ── */}
      <div style={{ ...cell({ background: '#040D08' }), gridColumn: 'span 3' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#065F46', marginBottom: 14 }}>
          Flax NFC
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <Pill label="Cards issued" value={fmtN(team)} green />
          <Pill label="Hardware"     value={fmtC(d.totalHw)} green />
          <Pill label={`Platform (${years}yr)`} value={fmtC(d.totalSub)} green />
          <Pill label="Total"        value={fmtC(d.totalFlax)} green />
        </div>
      </div>

      {/* ── [6] Bar chart ── */}
      <div style={{ ...cell(), gridColumn: 'span 8' }}>
        <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 11, color: 'var(--dim)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--muted)', display: 'inline-block' }} /> Paper
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--em)', display: 'inline-block' }} /> Flax
          </span>
        </div>
        <div style={{ height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={d.chart} barGap={4} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#242420" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B6B60' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 10, fill: '#6B6B60' }} axisLine={false} tickLine={false} width={40}
                tickFormatter={v => v >= 100000 ? (v / 100000).toFixed(1) + 'L' : v >= 1000 ? (v / 1000).toFixed(0) + 'K' : String(v)}
              />
              <Tooltip content={<ChartTip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar dataKey="Paper" fill="#333330" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="Flax"  fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── [7] Eco ── */}
      <div style={{ ...cell(), gridColumn: 'span 4' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 14 }}>
          Environmental impact
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { icon: '🌳', title: `${d.treeSaved} trees saved`, sub: '~115,000 cards = 1 tree', bg: '#071A12' },
            { icon: '♻️', title: `${fmtN(d.batches)} batches cut`, sub: 'Design, proof, delivery time', bg: '#1A1407' },
            { icon: '✏️', title: 'Free profile edits', sub: 'Zero reprint on title change', bg: '#0E0E1A' },
          ].map(item => (
            <div key={item.title} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 12,
              border: '1px solid var(--border)', background: item.bg,
            }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--light)' }}>{item.title}</div>
                <div style={{ fontSize: 11, color: 'var(--dim)', marginTop: 2 }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── [8] Compare bars ── */}
      <div style={{ ...cell(), gridColumn: 'span 4' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 18 }}>
          Cost comparison
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {[
            { label: 'Paper cards', val: d.totalPaper, color: 'var(--muted)',  textColor: 'var(--subtle)' },
            { label: 'Flax NFC',    val: d.totalFlax,  color: 'var(--em)',     textColor: 'var(--em)' },
          ].map(row => (
            <div key={row.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8 }}>
                <span style={{ color: 'var(--dim)' }}>{row.label}</span>
                <span style={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: row.textColor }}>{fmtC(row.val)}</span>
              </div>
              <div style={{ height: 6, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
                <div className="bar-transition" style={{
                  height: '100%', borderRadius: 4,
                  width: `${Math.min((row.val / maxC) * 100, 100)}%`,
                  background: row.color,
                }} />
              </div>
            </div>
          ))}
          <div style={{ paddingTop: 16, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontSize: 12, color: 'var(--dim)' }}>You save</span>
            <span style={{
              fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 300, lineHeight: 1,
              color: d.savings > 0 ? 'var(--em)' : 'var(--dim)',
            }}>
              {d.savings > 0 ? fmtINR(d.savings) : '—'}
            </span>
            {d.savings > 0 && (
              <span style={{ fontSize: 12, color: 'var(--em-dim)' }}>({d.savingsPct}%)</span>
            )}
          </div>
        </div>
      </div>

      {/* ── [9] Features ── */}
      <div style={{ ...cell({ background: 'var(--surface)' }), gridColumn: 'span 8' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 16 }}>
          What changes with Flax
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[
            { icon: '📲', title: 'Tap to share',    sub: 'Works with any phone — no app needed' },
            { icon: '📊', title: 'Analytics',       sub: 'See who tapped, when, where' },
            { icon: '🔗', title: 'CRM sync',        sub: 'Auto-log contacts to pipeline' },
            { icon: '⚡', title: 'Instant update',  sub: 'Edit profile live, everywhere' },
          ].map(f => (
            <div key={f.title} style={{
              border: '1px solid var(--border)', borderRadius: 14,
              padding: 16, background: 'var(--card)',
            }}>
              <div style={{ fontSize: 18, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--light)', marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 11, color: 'var(--dim)', lineHeight: 1.5 }}>{f.sub}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
