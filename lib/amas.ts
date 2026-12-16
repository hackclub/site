import { guestNotes, headliners } from './amas-guests'

export type Ama = {
  id: string
  slug: string
  title: string
  guest: string
  tagline: string
  featured: boolean
  desc: string
  host: string
  start: string
  end: string
  youtube: string
  image: string
  rsvp: string
  rsvpCount: number
}

const EVENTS = 'https://events.hackclub.com/api/amas'
const LUMA = 'https://api.lu.ma'
const LUMA_CALENDAR = 'hack-club'
const HOUR = 60 * 60 * 1000

export const nameKey = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]/g, '')

const guestFromTitle = (title: string) => {
  const clean = title.replace(/\s+/g, ' ').trim()
  const named = clean.match(/\bAMA\s+(?:with|w\/|w)\s+(.+)$/i)
  if (named) return named[1].trim()
  return (
    clean
      .replace(/^Hack Club\s+/i, '')
      .replace(/\s*AMA\s*$/i, '')
      .trim() || clean
  )
}

const endOf = (start: string, end?: string) =>
  end || new Date(new Date(start).getTime() + HOUR).toISOString()

const fromEvents = async (): Promise<Ama[]> => {
  const events = await fetch(EVENTS).then(r => r.json())
  if (!Array.isArray(events)) return []
  return events
    .filter(e => e && e.id && e.title && e.start)
    .map(e => {
      const note = guestNotes[String(e.id)] ?? {}
      return {
        id: String(e.id),
        slug: String(e.slug || e.id),
        title: String(e.title),
        guest: note.guest ?? guestFromTitle(String(e.title)),
        tagline: note.tagline ?? '',
        featured: Boolean(note.featured),
        desc: String(e.desc ?? ''),
        host: String(e.leader ?? '').replace(/^@/, ''),
        start: e.start,
        end: endOf(e.start, e.end),
        youtube: e.youtube || '',
        image: note.image ?? e.amaAvatar ?? '',
        rsvp: e.rsvpFormUrl || '',
        rsvpCount: 0
      }
    })
}

const fromLuma = async () => {
  const lookup = await fetch(`${LUMA}/url?url=${LUMA_CALENDAR}`).then(r =>
    r.json()
  )
  const calendar = lookup?.data?.calendar?.api_id
  if (!calendar) return []
  const entries = []
  for (const period of ['future', 'past']) {
    let cursor = ''
    for (let page = 0; page < 8; page++) {
      const query = new URLSearchParams({
        calendar_api_id: calendar,
        period,
        pagination_limit: '50'
      })
      if (cursor) query.set('pagination_cursor', cursor)
      const body = await fetch(`${LUMA}/calendar/get-items?${query}`).then(r =>
        r.json()
      )
      entries.push(...(body.entries ?? []))
      if (!body.has_more || !body.next_cursor) break
      cursor = body.next_cursor
    }
  }
  return entries.filter(
    entry =>
      entry?.event?.api_id &&
      entry.event.start_at &&
      /\bAMA\b/i.test(entry.event.name ?? '')
  )
}

const mergeLuma = (amas: Ama[], entries: any[]) => {
  for (const entry of entries) {
    const event = entry.event
    const guest = guestFromTitle(event.name)
    const when = new Date(event.start_at).getTime()
    const rsvp = `https://luma.com/${event.url}`
    const count = Number(entry.guest_count) || 0
    const match = amas.find(
      a =>
        nameKey(a.guest) === nameKey(guest) &&
        Math.abs(new Date(a.start).getTime() - when) < 72 * HOUR
    )
    if (match) {
      match.rsvp ||= rsvp
      match.rsvpCount = Math.max(match.rsvpCount, count)
      match.image ||= event.cover_url ?? ''
      continue
    }
    amas.push({
      id: event.api_id,
      slug: `luma-${event.url}`,
      title: event.name,
      guest,
      tagline: '',
      featured: false,
      desc: '',
      host: (entry.hosts ?? [])
        .map(h => h.name)
        .filter(Boolean)
        .slice(0, 3)
        .join(', '),
      start: event.start_at,
      end: endOf(event.start_at, event.end_at),
      youtube: '',
      image: event.cover_url ?? '',
      rsvp,
      rsvpCount: count
    })
  }
}

export const getAmas = async () => {
  const amas = await fromEvents().catch(e => {
    console.error(e, 'Failed to fetch AMAs')
    return [] as Ama[]
  })
  await fromLuma()
    .then(entries => mergeLuma(amas, entries))
    .catch(e => console.error(e, 'Failed to fetch AMAs from Luma'))
  const now = Date.now()
  const time = (a: Ama) => new Date(a.start).getTime()
  const upcoming = amas
    .filter(a => new Date(a.end).getTime() >= now)
    .sort((x, y) => time(x) - time(y))
  const past = amas
    .filter(a => new Date(a.end).getTime() < now)
    .sort((x, y) => time(y) - time(x))
  return { upcoming, past }
}

export const pickStars = (past: Ama[]) => {
  const named = headliners
    .map(name => past.find(a => nameKey(a.guest) === nameKey(name)))
    .filter(a => a && a.image)
  const featured = past.filter(a => a.featured && a.image)
  return [...new Set([...named, ...featured])].slice(0, 10)
}

export const hostCount = (past: Ama[]) =>
  new Set(
    past.flatMap(a =>
      a.host
        .split(/,| and /)
        .map(h => h.trim().toLowerCase())
        .filter(Boolean)
    )
  ).size

export const shortDate = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })

export const isLuma = (link: string) => {
  try {
    return ['luma.com', 'lu.ma'].includes(
      new URL(link).hostname.replace(/^www\./, '')
    )
  } catch {
    return false
  }
}
