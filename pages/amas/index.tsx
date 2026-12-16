import { useEffect, useMemo, useState } from 'react'
import Meta from '@hackclub/meta'
import Head from 'next/head'
import NextLink from 'next/link'
import ForceTheme from '../../components/force-theme'
import Nav from '../../components/nav'
import Footer from '../../components/footer'
import Wrap from '../../components/amas/styles'
import Photo from '../../components/amas/photo'
import Sheet, { RsvpLink } from '../../components/amas/sheet'
import { Ama, getAmas, hostCount, pickStars, shortDate } from '../../lib/amas'

const SLACK = 'https://hackclub.com/slack/'
const SLACK_CHANNEL = 'https://hackclub.slack.com/archives/C03QPB0SU3V'
const SEATS = [5, 3, 1, 0, 2, 4, 6]
const count = (n: number) => n.toLocaleString('en-US')
const year = (ama: Ama) => new Date(ama.start).getUTCFullYear()

const VERB =
  /^(co-)?(founded|created|runs|makes|teaches|builds|built|wrote|made|leads|started|invented)\b/i
const ROLE =
  /^((co-)?founder|president|ceo|first|creator|author|partner|nyt)\b/i

const afterName = (tagline: string) => {
  const text = tagline.trim()
  if (!text) return ''
  const lower = /^[A-Z][a-z]/.test(text)
    ? text[0].toLowerCase() + text.slice(1)
    : text
  if (VERB.test(text)) return ` who ${lower}`
  if (/^the\b/i.test(text)) return `, ${lower}`
  if (ROLE.test(text)) return `, the ${lower}`
  return `, ${text}`
}

const Hero = ({ past, open }: { past: Ama[]; open: (ama: Ama) => void }) => {
  const stars = useMemo(() => pickStars(past), [past])
  const [at, setAt] = useState(0)
  const [swap, setSwap] = useState(false)

  useEffect(() => {
    if (stars.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let fade
    const timer = setInterval(() => {
      setSwap(true)
      fade = setTimeout(() => {
        setAt(i => (i + 1) % stars.length)
        setSwap(false)
      }, 320)
    }, 2600)
    return () => {
      clearInterval(timer)
      clearTimeout(fade)
    }
  }, [stars.length])

  const seats = SEATS.map(i => stars[i]).filter(Boolean)
  const first = Math.min(...past.map(year))
  const rsvps = past.reduce((sum, a) => sum + a.rsvpCount, 0)
  const stats = [
    ['AMAs so far', past.length],
    ['On tape', past.filter(a => a.youtube).length],
    rsvps > 0 ? ['RSVPs on Luma', rsvps] : ['Different hosts', hostCount(past)],
    ['Years running', year(past[0]) - first + 1]
  ]

  return (
    <section className="hero" id="top">
      <div className="lineup">
        {seats.map(ama => (
          <button
            className="star"
            type="button"
            key={ama.id}
            aria-label={`${ama.guest}, ${ama.tagline || 'past guest'}. Open this AMA`}
            onClick={() => open(ama)}
          >
            <Photo ama={ama} eager />
            <span className="star-name">{ama.guest}</span>
            <span className="star-tag">
              {ama.tagline || shortDate(ama.start)}
            </span>
          </button>
        ))}
      </div>
      <div className="hero-inner">
        <p className="onair">
          <span className="onair-dot" />
          On air since {first}
        </p>
        <h1 className="hero-title">
          Ask <em>anyone</em> anything.
        </h1>
        {stars.length > 0 && (
          <p className={`roll${swap ? ' swap' : ''}`}>
            Yes, really. We talked to <b>{stars[at].guest}</b>
            <span>{afterName(stars[at].tagline)}</span>
          </p>
        )}
        <p className="hero-blurb">
          We get someone we've always wanted to talk to on a call, and any
          teenager in Hack Club can ask them whatever they want. It's live, and
          nobody brings slides.
        </p>
        <div className="hero-actions">
          <a className="btn btn-red" href={SLACK}>
            Get in the room
          </a>
          <a className="btn btn-ghost" href="#library">
            Watch the tapes
          </a>
        </div>
        <dl className="stats">
          {stats.map(([label, value]) => (
            <div key={label}>
              <dd>{count(Number(value))}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const Ticker = ({ past }: { past: Ama[] }) => {
  const names = (list: Ama[]) => [...new Set(list.map(a => a.guest))]
  const front = names(past.filter(a => a.featured))
  const rest = names(past.filter(a => !a.featured))
  const rows = [front, rest.length ? rest : front.slice().reverse()]
  return (
    <section className="ticker" aria-label="People who have done an AMA">
      {rows.map((row, r) => (
        <div className={`ticker-row${r ? ' ticker-row-back' : ''}`} key={r}>
          {[...row, ...row].map((name, i) => (
            <span key={i} aria-hidden={i >= row.length || undefined}>
              {name}
            </span>
          ))}
        </div>
      ))}
    </section>
  )
}

const Next = ({
  upcoming,
  open
}: {
  upcoming: Ama[]
  open: (ama: Ama) => void
}) => {
  const next = upcoming[0]
  const [now, setNow] = useState(0)

  useEffect(() => {
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (!next)
    return (
      <section className="next" id="next">
        <div className="next-quiet">
          <h2>The line is quiet right now.</h2>
          <p>Nobody's booked this week. That's your cue.</p>
          <NextLink
            className="btn btn-cream btn-small"
            href="/amas/run-your-own/"
          >
            Run your own
          </NextLink>
        </div>
      </section>
    )

  const start = new Date(next.start).getTime()
  const left = now ? Math.max(0, Math.floor((start - now) / 1000)) : 0
  const cells = [
    ['days', Math.floor(left / 86400)],
    ['hrs', Math.floor((left % 86400) / 3600)],
    ['min', Math.floor((left % 3600) / 60)],
    ['sec', left % 60]
  ]
  const when = now
    ? new Date(next.start).toLocaleString(undefined, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short'
      })
    : shortDate(next.start)

  return (
    <section className="next" id="next">
      <div className="next-wrap">
        <button className="next-card" type="button" onClick={() => open(next)}>
          <div className="polaroid">
            <Photo ama={next} eager />
          </div>
          <div>
            <p className="next-label">
              {now && start <= now ? 'Live right now' : 'Next call'}
            </p>
            <h2>{next.guest}</h2>
            <p>
              {next.tagline ? `${next.tagline} · ` : ''}
              {when}
            </p>
          </div>
          <div className="countdown">
            {cells.map(([unit, value], i) => (
              <div key={unit}>
                <b>{String(value).padStart(i ? 2 : 1, '0')}</b>
                <small>{unit}</small>
              </div>
            ))}
          </div>
        </button>
        <div className="next-actions">
          <RsvpLink ama={next} />
          {next.rsvpCount > 0 && (
            <span className="going">{count(next.rsvpCount)} going</span>
          )}
          {upcoming.length > 1 && (
            <span className="going">
              {upcoming.length - 1} more on the calendar
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

const Wall = ({ past, open }: { past: Ama[]; open: (ama: Ama) => void }) => (
  <section className="section" id="wall">
    <div className="section-head">
      <img
        className="sticker st-a"
        src="/amas/hero_sticker7.webp"
        alt=""
        loading="lazy"
      />
      <p className="eyebrow">The wall</p>
      <h2>They picked up.</h2>
      <p className="section-sub">
        Rocket presidents, people who built the tools you use every day, and one
        person famous for robots that don't work. Tap a photo.
      </p>
    </div>
    <div className="wall">
      {past
        .filter(a => a.featured)
        .map(ama => (
          <button
            className="wall-item"
            type="button"
            key={ama.id}
            aria-label={`${ama.guest}${ama.tagline ? `, ${ama.tagline}` : ''}`}
            onClick={() => open(ama)}
          >
            <div className="polaroid">
              <div className="wall-photo">
                <Photo ama={ama} />
                {ama.youtube && <span className="tape-badge">Tape</span>}
              </div>
              <div className="cap">
                <b>{ama.guest}</b>
                {ama.tagline && <span>{ama.tagline}</span>}
              </div>
            </div>
          </button>
        ))}
    </div>
  </section>
)

const Library = ({ past, open }: { past: Ama[]; open: (ama: Ama) => void }) => {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<number | 'all'>('all')
  const [taped, setTaped] = useState(false)
  const years = [...new Set(past.map(year))].sort((a, b) => b - a)
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const list = past.filter(ama => {
    if (taped && !ama.youtube) return false
    if (picked !== 'all' && year(ama) !== picked) return false
    const hay =
      `${ama.guest} ${ama.title} ${ama.tagline} ${ama.host}`.toLowerCase()
    return words.every(word => hay.includes(word))
  })

  const surprise = () => {
    const taped = past.filter(a => a.youtube)
    const pool = taped.length ? taped : past
    open(pool[Math.floor(Math.random() * pool.length)])
  }

  return (
    <section className="section" id="library">
      <div className="section-head">
        <img
          className="sticker st-b"
          src="/amas/hero_sticker5.webp"
          alt=""
          loading="lazy"
        />
        <p className="eyebrow">Library</p>
        <h2>Every call we ever made.</h2>
      </div>
      <div className="tools">
        <label className="search">
          <span className="sr">Search guests</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle
              cx="11"
              cy="11"
              r="7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="m16.5 16.5 4 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            placeholder={`Search ${past.length} guests`}
            autoComplete="off"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </label>
        <div className="chips" role="group" aria-label="Filter by year">
          {['all' as const, ...years].map(y => (
            <button
              className="chip"
              type="button"
              key={y}
              aria-pressed={picked === y}
              onClick={() => setPicked(y)}
            >
              {y === 'all' ? 'All' : y}
            </button>
          ))}
        </div>
        <label className="toggle">
          <input
            type="checkbox"
            checked={taped}
            onChange={event => setTaped(event.target.checked)}
          />
          <span>On tape only</span>
        </label>
        <button
          className="btn btn-ghost btn-small"
          type="button"
          onClick={surprise}
        >
          Surprise me
        </button>
      </div>
      <p className="count">
        {list.length === past.length
          ? `All ${list.length} AMAs`
          : `${list.length} of ${past.length} AMAs`}
      </p>
      <div className="grid">
        {!list.length && (
          <p className="empty">
            Nobody by that name has picked up. Yet. Pitch them in #amas.
          </p>
        )}
        {list.map(ama => (
          <button
            className="row"
            type="button"
            key={ama.id}
            onClick={() => open(ama)}
          >
            <Photo ama={ama} />
            <div>
              <div className="row-name">{ama.guest}</div>
              {ama.tagline && <div className="row-tag">{ama.tagline}</div>}
              <div className="row-meta">
                {shortDate(ama.start)}
                {ama.rsvpCount > 0 && ` · ${count(ama.rsvpCount)} RSVPs`}
                {ama.host && ` · hosted by ${ama.host}`}
              </div>
            </div>
            {ama.youtube ? (
              <span
                className="row-play"
                role="img"
                aria-label="Recording available"
              />
            ) : (
              <span />
            )}
          </button>
        ))}
      </div>
    </section>
  )
}

const Numbers = ({ past }: { past: Ama[] }) => {
  const tally = new Map<number, number>()
  for (const ama of past) tally.set(year(ama), (tally.get(year(ama)) ?? 0) + 1)
  const from = Math.min(...tally.keys())
  const to = Math.max(...tally.keys())
  const years: [number, number][] = []
  for (let y = from; y <= to; y++) years.push([y, tally.get(y) ?? 0])
  const most = Math.max(...years.map(([, n]) => n), 1)
  const busiest = years.slice().sort((a, b) => b[1] - a[1])[0]
  const first = past[past.length - 1]
  const hosts = new Map<string, number>()
  for (const ama of past)
    if (ama.host) hosts.set(ama.host, (hosts.get(ama.host) ?? 0) + 1)
  const topHost = [...hosts.entries()].sort((a, b) => b[1] - a[1])[0]
  const crowd = past.slice().sort((a, b) => b.rsvpCount - a.rsvpCount)[0]
  const facts = [
    ['Busiest year', busiest[0], `${busiest[1]} calls in twelve months`],
    ['The first one', first.guest, shortDate(first.start)],
    ['Most recent', past[0].guest, shortDate(past[0].start)],
    topHost && ['Hosted the most', topHost[0], `${topHost[1]} AMAs run`],
    crowd.rsvpCount > 0 && [
      'Biggest RSVP crowd',
      crowd.guest,
      `${count(crowd.rsvpCount)} people said "I'm in"`
    ]
  ].filter(Boolean)

  return (
    <section className="section" id="numbers">
      <div className="section-head">
        <img
          className="sticker st-c"
          src="/amas/hero_sticker6.webp"
          alt=""
          loading="lazy"
        />
        <p className="eyebrow">Numbers</p>
        <h2>Not bad for a group chat.</h2>
      </div>
      <div className="numbers">
        <div className="chart-card">
          <h3>AMAs per year</h3>
          <div className="chart" role="img" aria-label="AMAs per year">
            {years.map(([y, n]) => (
              <div className="bar" key={y}>
                <b>{n}</b>
                <i
                  style={{
                    height: `${Math.max(2, Math.round((n / most) * 78))}%`
                  }}
                />
                <small>'{String(y).slice(2)}</small>
              </div>
            ))}
          </div>
        </div>
        <ul className="facts">
          {facts.map(([label, big, small]) => (
            <li key={label}>
              <small>{label}</small>
              <b>{big}</b>
              <span>{small}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const Page = ({ upcoming, past }: { upcoming: Ama[]; past: Ama[] }) => {
  const [active, setActive] = useState<Ama | null>(null)

  const open = (ama: Ama) => {
    setActive(ama)
    window.history.replaceState(null, '', `#${ama.slug}`)
  }

  const close = () => {
    setActive(null)
    const { pathname, search } = window.location
    window.history.replaceState(null, '', pathname + search)
  }

  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1))
      const ama = [...upcoming, ...past].find(a => a.slug === slug)
      if (ama) setActive(ama)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [upcoming, past])

  return (
    <>
      <Meta
        as={Head}
        title="AMAs"
        description="We get someone we've always wanted to talk to on a call, and any teenager in Hack Club can ask them whatever they want. Past guests include Elon Musk, Sal Khan, Vitalik Buterin, George Hotz and more."
        image="https://cloud-n6i5i4zb9-hack-club-bot.vercel.app/62020-07-24_03dp4nhf5acfeyhvg84whafyhe1q30zq.jpeg"
      />
      <ForceTheme theme="dark" />
      <Nav dark />
      <Wrap>
        {past.length > 0 && <Hero past={past} open={open} />}
        {past.length > 0 && <Ticker past={past} />}
        <Next upcoming={upcoming} open={open} />
        {past.length > 0 && (
          <>
            <Wall past={past} open={open} />
            <img
              className="ribbon"
              src="/amas/creature1.webp"
              alt=""
              loading="lazy"
            />
            <Library past={past} open={open} />
            <Numbers past={past} />
          </>
        )}
        <section className="ask-next">
          <h2>Who should we call next?</h2>
          <p>
            Anyone in Hack Club can pitch a guest and host the call. Float a
            name in #amas, or see how it's done.
          </p>
          <div className="hero-actions">
            <a className="btn btn-red" href={SLACK_CHANNEL}>
              Pitch them in #amas
            </a>
            <NextLink className="btn btn-ghost" href="/amas/run-your-own/">
              Run your own
            </NextLink>
          </div>
        </section>
        <img
          className="scene"
          src="/amas/footer-dark.webp"
          alt=""
          loading="lazy"
        />
        <Sheet ama={active} onClose={close} />
      </Wrap>
      <Footer dark />
    </>
  )
}

export default Page

export const getStaticProps = async () => {
  const { upcoming, past } = await getAmas()
  return { props: { upcoming, past }, revalidate: 300 }
}
