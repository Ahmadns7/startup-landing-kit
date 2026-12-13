import { useEffect, useState } from 'react'

const features = [
  { icon: '◉', title: 'Live dashboards', text: 'See signups, activation, and revenue the moment they happen — no spreadsheets, no waiting for Monday reports.' },
  { icon: '⬢', title: 'Funnel analysis', text: 'Find exactly where new users drop off, and test a fix the same week instead of guessing for a quarter.' },
  { icon: '✦', title: 'Weekly insights', text: 'A short, plain-language summary of what changed and why, delivered to your inbox every Monday morning.' },
  { icon: '⚑', title: 'Goal tracking', text: 'Set one north-star metric and watch every team decision move it — or not — in real time.' },
  { icon: '⬣', title: 'Team alerts', text: 'Get pinged in Slack when a key metric spikes or stalls, so surprises stop being surprises.' },
  { icon: '◎', title: 'Privacy-first', text: 'Your data stays yours. EU hosting, no ad trackers, and export everything with one click.' },
]

const steps = [
  { n: '1', title: 'Connect your product', text: 'Drop in one snippet or connect Stripe, Segment, or your database. Most teams are live in under an hour.' },
  { n: '2', title: 'Pick your north star', text: 'Choose the one metric that matters most. Northloop builds your dashboard around it automatically.' },
  { n: '3', title: 'Decide every Monday', text: 'Start the week with a clear summary of what moved, what caused it, and what to try next.' },
]

const plans = [
  { name: 'Starter', monthly: 29, yearly: 24, blurb: 'For early products finding their first users.', features: ['Up to 10k monthly events', 'Live dashboard', 'Weekly insight email', 'Email support'], featured: false },
  { name: 'Growth', monthly: 79, yearly: 64, blurb: 'For teams turning traction into a habit.', features: ['Up to 100k monthly events', 'Funnels & goal tracking', 'Slack alerts', 'Unlimited seats', 'Priority support'], featured: true },
  { name: 'Scale', monthly: 199, yearly: 159, blurb: 'For companies with data in every direction.', features: ['Unlimited events', 'Custom data warehouse sync', 'SSO & audit logs', 'Dedicated success manager'], featured: false },
]

const testimonials = [
  { quote: 'We replaced three tools and a very tired spreadsheet. Monday meetings now start with answers instead of arguments.', name: 'Maya Chen', role: 'Co-founder, Loopwork' },
  { quote: 'Northloop showed us the exact step where trial users vanished. Fixing it lifted activation by 18% in a month.', name: 'Daniel Osei', role: 'Head of Product, Fernpay' },
  { quote: 'It is the first analytics tool our whole team actually opens. The weekly summary alone is worth it.', name: 'Sofia Marino', role: 'CEO, Cartella' },
]

const faqs = [
  { q: 'How long does setup take?', a: 'Most teams connect their product and see their first dashboard within an hour. If you use Stripe or Segment, it is closer to ten minutes.' },
  { q: 'Do I need a data team to use Northloop?', a: 'No. Northloop is built for founders and small teams. Insights are written in plain language, and every chart explains what it means.' },
  { q: 'Can I cancel anytime?', a: 'Yes. Plans are month-to-month unless you choose annual billing, and you can export all of your data before you leave.' },
  { q: 'Where is my data stored?', a: 'In EU data centres, encrypted in transit and at rest. We never sell data or use it for advertising.' },
]

const logos = ['Loopwork', 'Fernpay', 'Cartella', 'Brightpath', 'Nomadly', 'Kite & Co', 'Helios', 'Papertrail']

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">◉</span>
      Northloop
    </a>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [yearly, setYearly] = useState(true)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div id="top" className="min-h-screen bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="#features">Features</a>
            <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="#how">How it works</a>
            <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="#pricing">Pricing</a>
            <a className="hover:text-indigo-600 dark:hover:text-indigo-400" href="#faq">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-sm dark:border-slate-700">
              {dark ? '☀' : '☾'}
            </button>
            <a href="#cta" className="hidden rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 sm:block">
              Start free
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 dark:border-slate-700 md:hidden">☰</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-slate-200 px-5 py-3 text-sm font-medium dark:border-slate-800 md:hidden">
            {['Features', 'How it works', 'Pricing', 'FAQ'].map((item) => (
              <a key={item} onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" href={`#${item === 'How it works' ? 'how' : item.toLowerCase()}`}>{item}</a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-600/20" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
              ✦ New: weekly insight summaries
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Know what your users do. <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">Decide what to build next.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Northloop turns your product data into one clear dashboard and a plain-language summary every Monday — so your team spends the week shipping, not arguing about numbers.
            </p>
            <form
              className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true) }}
            >
              <label className="sr-only" htmlFor="hero-email">Work email</label>
              <input
                id="hero-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-indigo-900"
              />
              <button className="shrink-0 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500">
                Start free trial
              </button>
            </form>
            {sent
              ? <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">Thanks — check your inbox to confirm your workspace.</p>
              : <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Free 14-day trial · No credit card required · Cancel anytime</p>}
            <div className="mt-10 flex gap-10">
              {[['4,200+', 'teams onboard'], ['18%', 'avg. activation lift'], ['4.9/5', 'customer rating']].map(([value, label]) => (
                <div key={label}>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{value}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard mock */}
          <div className="animate-float relative">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-indigo-600/10 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900 dark:text-white">This week</p>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">▲ 18% activation</span>
              </div>
              <div className="mt-5 flex h-36 items-end gap-2" aria-hidden="true">
                {[35, 48, 42, 60, 55, 72, 68, 85, 78, 95, 88, 100].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t-md ${i === 11 ? 'bg-gradient-to-t from-indigo-600 to-violet-400' : 'bg-indigo-200 dark:bg-indigo-900'}`} />
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[['Signups', '1,284'], ['Activated', '642'], ['Revenue', '$18.2k']].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 px-2 py-3 dark:bg-slate-800">
                    <p className="text-base font-extrabold text-slate-900 dark:text-white">{value}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-900 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-200">
                ✦ Insight: users who invite a teammate on day one retain 2.3× better. Consider prompting invites after signup.
              </p>
            </div>
          </div>
        </div>

        {/* Logo marquee */}
        <div className="border-y border-slate-200 py-6 dark:border-slate-800">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">Trusted by growing teams at</p>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="animate-marquee flex w-max gap-14 pr-14">
              {[...logos, ...logos].map((logo, i) => (
                <span key={i} className="text-lg font-bold text-slate-400 dark:text-slate-500">{logo}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Everything you need to understand your users</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center">One tool instead of a dashboard here, a spreadsheet there, and a meeting about which number is right.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-600/10 dark:border-slate-800 dark:bg-slate-900">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-100 text-lg text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{f.icon}</span>
              <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 bg-slate-50 py-20 dark:bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Live in an afternoon, useful every Monday</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <article key={s.n} className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-extrabold text-white">{s.n}</span>
                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Pricing that grows with you</h2>
        <div className="mt-6 flex items-center justify-center gap-3 text-sm font-medium">
          <span className={yearly ? 'text-slate-400' : 'text-slate-900 dark:text-white'}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            aria-label="Toggle annual billing"
            className={`relative h-7 w-12 rounded-full transition ${yearly ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${yearly ? 'left-6' : 'left-1'}`} />
          </button>
          <span className={yearly ? 'text-slate-900 dark:text-white' : 'text-slate-400'}>Annual <span className="text-emerald-600 dark:text-emerald-400">(save ~20%)</span></span>
        </div>
        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`flex flex-col rounded-3xl border p-7 ${plan.featured ? 'border-indigo-600 bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30 lg:-my-3 lg:py-10' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'}`}>
              {plan.featured && <span className="mb-3 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide">Most popular</span>}
              <h3 className={`text-lg font-extrabold ${plan.featured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{plan.name}</h3>
              <p className={`mt-1 text-sm ${plan.featured ? 'text-indigo-100' : ''}`}>{plan.blurb}</p>
              <p className="mt-5">
                <span className={`text-4xl font-extrabold ${plan.featured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>${yearly ? plan.yearly : plan.monthly}</span>
                <span className={plan.featured ? 'text-indigo-100' : 'text-slate-500'}> / month{yearly ? ', billed annually' : ''}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2"><span aria-hidden="true">✓</span>{feature}</li>
                ))}
              </ul>
              <a href="#cta" className={`mt-7 rounded-full px-5 py-3 text-center text-sm font-semibold transition ${plan.featured ? 'bg-white text-indigo-700 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-500'}`}>
                Start free trial
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Teams start their week with Northloop</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900">
                <p className="text-amber-500" aria-label="5 out of 5 stars">★★★★★</p>
                <blockquote className="mt-3 text-sm leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">{t.name.split(' ').map((w) => w[0]).join('')}</span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900 dark:text-white">{t.name}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Questions, answered</h2>
        <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {faqs.map((faq, i) => (
            <div key={faq.q}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-slate-900 dark:text-white">
                {faq.q}
                <span aria-hidden="true" className="text-indigo-600 dark:text-indigo-400">{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <p className="px-6 pb-5 text-sm leading-relaxed">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-extrabold tracking-tight">Your next Monday could start with answers.</h2>
          <p className="mx-auto mt-3 max-w-xl text-indigo-100">Connect your product today and get your first insight summary this week. Free for 14 days, no credit card required.</p>
          <a href="#top" className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-bold text-indigo-700 shadow-xl transition hover:bg-indigo-50">
            Start your free trial
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 dark:text-slate-400 sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} Northloop. A demo landing page kit by MercuReal Tech Solutions.</p>
          <nav className="flex gap-6">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
