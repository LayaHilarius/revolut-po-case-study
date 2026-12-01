import './hub.css'

// A one-page note to Revolut's hiring team. Unlisted: shared only by link.

const ME = [
  'I think about the end user at every step.',
  'Developer by title, never only a developer: I talk to merchants, write requirements, ship, then check the metrics.',
  'I built Juspay’s Open Finance Playground: launched on stage to 200+ people, used to pitch ~20 merchants.',
  'I built LATAM Airlines’ checkout: 400 payments a day.',
  'I’ve shipped Apple Pay, Google Pay, Pix and UPI.',
]

const DONE = [
  { text: '2,500 reviews analysed: 53.3% of 1-star reviews are customers locked out.', link: '#/tracker', label: 'Prototype' },
  { text: 'Fraud rules in SQL: 0.6% → 99.8% of fraud money stopped.', link: '#/fraud', label: 'Dashboard' },
  { text: 'Every Revolut module and how it makes money.', link: '#/revolut', label: 'Breakdown' },
]

const BET = [
  'You made $2.3bn profit in 2025. A graduate hire is a small bet.',
  'You want 20m customers in India by 2030. I’m from India and I’ve built UPI.',
  'Early investments grow. I’ll be one of them.',
]

export default function Why() {
  return (
    <div className="hub why">
      <article className="why-card">
        <p className="hub-eyebrow">A note to the Revolut team</p>
        <h1>Why Revolut, why me</h1>
        <p className="why-open">Hi Revolut team,</p>
        <p className="why-open">
          You might have noticed I’ve applied to more than one role at Revolut. That’s not because I’m unsure what I want. It’s because I’m sure <em>where</em> I want to be. Revolut’s idea, a bank that works the same way in every country, and listening to Nik talk about building it got me hooked. I’m trying to get in any way I can, and I’d rather show you why than just say it.
        </p>

        <h2>Why me</h2>
        <ul>{ME.map((t) => <li key={t}>{t}</li>)}</ul>

        <h2>What I’ve already done for Revolut</h2>
        <ul>
          {DONE.map((d) => (
            <li key={d.label}>
              {d.text} <a href={d.link}>{d.label} →</a>
            </li>
          ))}
        </ul>

        <h2>Why it’s a good bet</h2>
        <ul>{BET.map((t) => <li key={t}>{t}</li>)}</ul>

        <p className="why-ask"><b>One ask:</b> give me one conversation.</p>

        <p className="why-sign">
          Laya H · <a href="https://layahilarius.github.io/">layahilarius.github.io</a> ·{' '}
          <a href="https://www.linkedin.com/in/laya17">linkedin.com/in/laya17</a>
        </p>
      </article>
    </div>
  )
}
