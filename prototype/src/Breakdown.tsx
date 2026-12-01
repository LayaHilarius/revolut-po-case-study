import { useState } from 'react'
import './hub.css'

// Revolut, broken down: the app's eight module groups around a phone.
// Tap a module to see what's in it, how it earns, who it competes with,
// and the metric I'd own as its Product Owner. Facts: Revolut 2025 results,
// checked 26 Nov 2026 (see ../../docs or the README for sources).

type Module = {
  id: string
  side: 'left' | 'right'
  row: 0 | 1 | 2 | 3
  title: string
  stat: string
  statLabel: string
  icon: JSX.Element
  inside: string[]
  earns: string
  rivals: string
  northStar: string
  guardrail: string
  note?: string
  perCustomer: string
  perTxn: string
}

const I = {
  card: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h4" /></>,
  star: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z" />,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  loan: <><path d="M3 10l9-6 9 6" /><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" /></>,
  plane: <path d="M10 21l2-7-7-3 1-2 8 1 4-6a1.5 1.5 0 0 1 2 2l-4 6 1 8-2 1-3-7z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3M3 13h18" /></>,
  kid: <><circle cx="12" cy="7" r="3" /><path d="M6 21v-3a6 6 0 0 1 12 0v3" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
}

const MODULES: Module[] = [
  {
    id: 'everyday', side: 'left', row: 0, title: 'Everyday money', stat: '$2.1bn', statLabel: 'cards $1.3bn + FX $0.8bn', icon: I.card,
    inside: ['Current account, physical, virtual and disposable cards', 'Hold and exchange 30+ currencies', 'Free transfers to other Revolut users by @revtag, international transfers', 'Bill splitting, Pockets, budgeting and analytics', 'RevPoints loyalty: 17m users in 36 markets'],
    earns: 'A small cut of every card payment (interchange, +45%) and a margin on currency exchange (+43%). FX was the original product.',
    rivals: 'Wise for FX and transfers, Monzo and Starling in the UK, N26 in Europe, every high-street bank.',
    northStar: 'Customers who use Revolut as their main account (salary in, monthly spend)',
    guardrail: 'Failed or declined card payments',
    perCustomer: '~$31 a year',
    perTxn: 'Card payment: ~$0.10 on a $50 debit payment (EU/UK debit interchange is capped at 0.2%). Exchange: free up to your plan’s monthly limit, then a fair-usage fee (about 1% on the free plan), so ~$1 on $100.',
  },
  {
    id: 'plans', side: 'left', row: 1, title: 'Plans', stat: '$936m', statLabel: 'subscriptions, +67%: fastest growing', icon: I.star,
    inside: ['Standard (free), Plus, Premium, Metal, Ultra', 'Each tier adds perks: higher limits, insurance, lounge access, better FX and trading fees', 'Plan adoption grew 42% in 2025'],
    earns: 'Monthly or yearly fees. Recurring, predictable and high-margin.',
    rivals: 'Bank premium accounts, travel credit cards, other neobanks’ paid tiers.',
    northStar: 'Paid subscribers still active after 90 days',
    guardrail: 'Cancellations and complaints about auto-renewal',
    note: 'Risk: perks cost money, and people cancel when they stop using them.',
    perCustomer: '~$14 a year across all customers',
    perTxn: 'Not per transaction: a flat fee per paying member, from Plus up to Ultra at £60 a month in the UK.',
  },
  {
    id: 'wealth', side: 'left', row: 2, title: 'Wealth', stat: '$876m', statLabel: 'stocks, crypto, savings, +31%', icon: I.chart,
    inside: ['Stocks and ETFs, investment plans, robo-advisor', 'Crypto, plus Revolut X for active traders', 'Gold and silver, savings and money-market funds', 'CFD trading in 29 countries'],
    earns: 'Trading fees, FX on foreign stocks, crypto spreads, and the margin on savings.',
    rivals: 'Trading 212, eToro, Coinbase, bank investment apps.',
    northStar: 'Customers who invest every month',
    guardrail: 'Losses from complex products for beginners (complaints, regulator flags)',
    perCustomer: '~$13 a year',
    perTxn: 'A trading fee or spread on each trade, plus FX when you buy foreign stocks. Free trades are limited by plan.',
  },
  {
    id: 'credit', side: 'left', row: 3, title: 'Credit', stat: 'Next bet', statLabel: 'part of $1.3bn interest income', icon: I.loan,
    inside: ['Personal loans, credit cards, overdrafts', 'Mortgages: just starting (refinancing in Lithuania)'],
    earns: 'Interest on loans. Total interest income (deposits and loans) was $1.3bn, +23%.',
    rivals: 'Banks, Klarna-style buy now pay later, card issuers.',
    northStar: 'Loan volume repaid on time',
    guardrail: 'Default rate',
    note: 'Becoming a full bank (UK in March 2026, Mexico, US application) is what unlocks lending at scale.',
    perCustomer: '~$19 a year (all interest income, deposits included)',
    perTxn: 'Interest over the life of a loan, not per transaction.',
  },
  {
    id: 'lifestyle', side: 'right', row: 0, title: 'Lifestyle', stat: '~$340m', statLabel: '“other” revenue, +73%', icon: I.plane,
    inside: ['Revolut Mobile (UK, Poland) and travel eSIM', 'Stays and experiences booking with cashback', 'Travel Mode, Street Mode, in-app calling'],
    earns: 'Commissions on bookings, mobile plans, card delivery and other sales.',
    rivals: 'Booking sites, mobile networks, eSIM apps.',
    northStar: 'Monthly users of a lifestyle feature',
    guardrail: 'Core banking speed and reliability (the super app mustn’t get slower)',
    note: 'The “super app” layer: reasons to open Revolut even when you’re not paying.',
    perCustomer: '~$5 a year',
    perTxn: 'A commission on each booking or mobile plan sold.',
  },
  {
    id: 'business', side: 'right', row: 1, title: 'Business', stat: '16%', statLabel: 'of income, 767K customers (+33%)', icon: I.briefcase,
    inside: ['Business accounts, corporate cards, expenses, payroll and payouts', 'Merchant acquiring: card terminals, Revolut Pay at checkout, payment links', '$365bn transaction volume'],
    earns: 'Plan fees, FX, card and acquiring fees.',
    rivals: 'Stripe and PayPal for payments, Wise Business, business banks.',
    northStar: 'Businesses that run payroll or take payments through Revolut each month',
    guardrail: 'Payment success rate at checkout',
    note: 'My edge: I’ve shipped Apple Pay, Google Pay, Pix and UPI at Juspay.',
    perCustomer: '~$1,250 a year per business customer',
    perTxn: 'Plan fees, plus a fee on each card or checkout payment taken (acquiring).',
  },
  {
    id: 'under18', side: 'right', row: 2, title: 'Revolut <18', stat: '6–17', statLabel: 'year olds, controlled by parents', icon: I.kid,
    inside: ['Accounts and cards for children and teens', 'Parents set limits and see spending', 'Savings goals and money lessons'],
    earns: 'Little directly: it wins tomorrow’s customers and keeps the family on Revolut.',
    rivals: 'GoHenry, bank junior accounts.',
    northStar: 'Teens who move to a full account at 18',
    guardrail: 'Parent complaints and child safety incidents',
    perCustomer: 'Close to $0 directly',
    perTxn: 'Like a normal account: interchange on card spending, but small amounts.',
  },
  {
    id: 'trust', side: 'right', row: 3, title: 'Trust & safety', stat: 'Under it all', statLabel: 'fraud, AML, KYC, scam warnings', icon: I.shield,
    inside: ['Fraud detection and scam warnings', 'Anti-money-laundering checks', 'Identity checks (KYC) at sign-up and later'],
    earns: 'Costs money, but it’s what regulators judge Revolut on, and what keeps the licences.',
    rivals: 'Every bank is measured on it.',
    northStar: 'Money lost to scams per £1m sent',
    guardrail: 'Genuine customers wrongly blocked',
    note: 'Where my two projects sit: locked-out customers (tracker) and fraud rules (SQL).',
    perCustomer: 'A cost, not income',
    perTxn: 'Every check costs money; a stopped scam saves the refund.',
  },
]

const ROW_Y = [90, 237, 383, 530]
const PHONE_Y = [150, 260, 370, 480]
function pathFor(m: Module) {
  const y = ROW_Y[m.row]
  const py = PHONE_Y[m.row]
  return m.side === 'left' ? `M290 ${y} H340 V${py} H392` : `M710 ${y} H660 V${py} H608`
}

export default function Breakdown() {
  const [open, setOpen] = useState('everyday')
  const m = MODULES.find((x) => x.id === open)!
  const pick = (id: string) => {
    setOpen(id)
    requestAnimationFrame(() => document.getElementById('bd-detail')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }

  return (
    <div className="hub">
      <p className="hub-crumbs"><a href="#/">← Case study overview</a></p>
      <header className="hub-head">
        <p className="hub-eyebrow">Product breakdown · Laya H</p>
        <h1>Revolut, module by module</h1>
        <p className="hub-intro">
          $6.0bn revenue and 68.3m customers in 2025. Eight groups of products sit on one app. Tap a module to see how it earns and the metric I’d own.
        </p>
      </header>

      <div className="hub-stage bd" aria-label="Revolut modules">
        <svg className="hub-lines" viewBox="0 0 1000 620" aria-hidden="true">
          {MODULES.map((x, i) => (
            <g key={x.id}>
              <path id={`bp-${x.id}`} d={pathFor(x)} className={`hub-path${x.id === open ? ' on' : ''}`} style={{ animationDelay: `${0.4 + i * 0.1}s` }} />
              <circle r="4" className="hub-dot">
                <animateMotion dur="3s" begin={`-${i * 0.4}s`} repeatCount="indefinite">
                  <mpath href={`#bp-${x.id}`} />
                </animateMotion>
              </circle>
            </g>
          ))}
        </svg>

        <div className="hub-phone bd-phone" aria-hidden="true">
          <div className="hp-notch" />
          <div className="hp-top"><span>Home</span><span className="hp-pill">All accounts</span></div>
          <div className="hp-eta">
            <small>Total balance</small>
            <b>€2,480.50</b>
          </div>
          <div className="bd-actions">
            {['Add money', 'Exchange', 'Transfer', 'More'].map((a) => <span key={a}><i />{a}</span>)}
          </div>
          <div className="bd-tiles">
            {MODULES.map((x) => (
              <span key={x.id} className={x.id === open ? 'on' : ''}>
                <svg viewBox="0 0 24 24">{x.icon}</svg>
              </span>
            ))}
          </div>
          <div className="bd-mix">
            <b>2025 revenue, $bn</b>
            {[['Cards', 1.3], ['Interest', 1.3], ['Plans', 0.94], ['Wealth', 0.88], ['FX', 0.8], ['Other', 0.34]].map(([l, v]) => (
              <span key={l as string}>
                <em>{l}</em>
                <i style={{ width: `${((v as number) / 1.3) * 100}%` }} />
                <small>{v}</small>
              </span>
            ))}
          </div>
          <div className="hp-tap">Concept illustration, not Revolut’s real screen</div>
        </div>

        {MODULES.map((x, i) => (
          <button
            key={x.id}
            className={`hub-card ${x.side} b${x.row}${x.id === open ? ' active' : ''}`}
            style={{ animationDelay: `${0.2 + i * 0.08}s` }}
            onClick={() => pick(x.id)}
            aria-pressed={x.id === open}
          >
            <span className="hc-icon"><svg viewBox="0 0 24 24" aria-hidden="true">{x.icon}</svg></span>
            <span className="hc-body">
              <span className="hc-title">{x.title}</span>
              <span className="hc-stat">{x.stat}</span>
              <span className="hc-line">{x.statLabel}</span>
            </span>
          </button>
        ))}
      </div>

      <section className="bd-detail" id="bd-detail" key={m.id}>
        <div className="bd-detail-head">
          <span className="hc-icon big"><svg viewBox="0 0 24 24" aria-hidden="true">{m.icon}</svg></span>
          <div>
            <h2>{m.title}</h2>
            <p>{m.stat} · {m.statLabel}</p>
          </div>
        </div>
        <div className="bd-money">
          <div><small>Earned per customer</small><b>{m.perCustomer}</b></div>
          <div><small>Earned per transaction</small><p>{m.perTxn}</p></div>
        </div>
        <div className="bd-grid">
          <div>
            <h3>What’s in it</h3>
            <ul>{m.inside.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <h3>How it makes money</h3>
            <p>{m.earns}</p>
            <h3>Up against</h3>
            <p>{m.rivals}</p>
          </div>
          <div className="bd-po">
            <h3>If I owned it</h3>
            <p><b>North star:</b> {m.northStar}</p>
            <p><b>Guardrail:</b> {m.guardrail}</p>
            {m.note && <p className="bd-note">{m.note}</p>}
          </div>
        </div>
      </section>

      <section className="hub-story">
        <h2>What Revolut earns per customer</h2>
        <p className="bd-model">
          <b>About $88 per customer a year</b> ($6.0bn ÷ 68.3m customers), or roughly $7 a month. Split by where it comes from:
        </p>
        <div className="bd-unit">
          {[['Card payments', 19], ['Interest', 19], ['Subscriptions', 13.7], ['Wealth', 12.8], ['FX', 11.7], ['Other', 5]].map(([l, v]) => (
            <div key={l as string} className="bd-unit-row">
              <span>{l}</span>
              <span className="bd-unit-track"><i style={{ width: `${((v as number) / 19) * 100}%` }} /></span>
              <b>${v}</b>
            </div>
          ))}
        </div>
        <p className="hub-foot">
          Rough maths: each 2025 revenue line divided by 68.3m retail customers. Business revenue sits inside these lines too, so the per-customer figures are a little high. Per-transaction examples use public fee rules (EU/UK interchange cap) and plan pricing; check them in the app before quoting.
        </p>
        <h2 className="bd-gap">The business model in one line</h2>
        <p className="bd-model">
          A free account with cheap FX brings people in. Card spending and deposits earn quietly. Paid plans, wealth and credit earn the most from the most engaged users. 76% of revenue is fees, so Revolut depends less on interest rates than a normal bank.
        </p>
        <p className="hub-foot">
          Sources: Revolut’s 2025 results (revenue $6.0bn, 68.3m retail customers) and product pages, checked 26 Nov 2026. Product concept and breakdown by Laya H, not affiliated with Revolut.
        </p>
      </section>
    </div>
  )
}
