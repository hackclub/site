import { Fragment, ReactNode, useEffect, useRef, useState } from 'react'
import { Ama, isLuma, shortDate } from '../../lib/amas'
import Photo from './photo'

const youtubeId = (link: string) => {
  try {
    const url = new URL(link)
    if (url.hostname === 'youtu.be') return url.pathname.slice(1).split('/')[0]
    if (url.pathname.startsWith('/live/') || url.pathname.startsWith('/embed/'))
      return url.pathname.split('/')[2]
    return url.searchParams.get('v') || ''
  } catch {
    return ''
  }
}

const PATTERN =
  /\[([^\]]+)\]\((https?:\/\/[^\s)]+(?:\([^\s)]*\))?[^\s)]*)\)|\*\*([^*]+)\*\*|_([^_]+)_|<(https?:\/\/[^>|\s]+)(?:\|([^>]+))?>/g

const inline = (text: string) => {
  const parts: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(PATTERN)) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const href = m[2] || m[5]
    if (href)
      parts.push(
        <a href={href} target="_blank" rel="noopener noreferrer">
          {m[1] || m[6] || m[5]}
        </a>
      )
    else if (m[3]) parts.push(<strong>{m[3]}</strong>)
    else parts.push(<em>{m[4]}</em>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)
}

const Prose = ({ desc }: { desc: string }) => {
  const blocks = desc
    .replace(/:[a-z0-9_+-]+:/gi, '')
    .replace(/\*\*\s*\*\*/g, ' ')
    .replace(/_\s*_/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .split(/\n{2,}/)
    .map(block => block.trim().replace(/\n/g, ' '))
    .filter(Boolean)
  if (!blocks.length) return null
  return (
    <div className="prose">
      {blocks.map((block, i) => (
        <p key={i}>{inline(block)}</p>
      ))}
    </div>
  )
}

export const RsvpLink = ({ ama, small }: { ama: Ama; small?: boolean }) => (
  <a
    className={`btn btn-red${small ? ' btn-small' : ''}`}
    href={ama.rsvp || 'https://hackclub.com/slack/'}
    target="_blank"
    rel="noopener noreferrer"
  >
    {!ama.rsvp
      ? 'Join the Slack to ask'
      : isLuma(ama.rsvp)
        ? 'RSVP on Luma'
        : 'RSVP'}
  </a>
)

const Sheet = ({ ama, onClose }: { ama: Ama | null; onClose: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const [playing, setPlaying] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const node = dialog.current
    if (!node) return
    setPlaying(false)
    setCopied(false)
    if (ama && !node.open) node.showModal()
    if (!ama && node.open) node.close()
    if (ama) node.scrollTop = 0
  }, [ama])

  const upcoming = ama ? new Date(ama.end).getTime() > Date.now() : false
  const video = ama ? youtubeId(ama.youtube) : ''

  const copy = () => {
    const { origin, pathname } = window.location
    navigator.clipboard?.writeText(`${origin}${pathname}#${ama.slug}`)
    setCopied(true)
  }

  return (
    <dialog
      className="sheet"
      ref={dialog}
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={event => {
        if (event.target === dialog.current) onClose()
      }}
    >
      <button
        className="sheet-close"
        type="button"
        aria-label="Close"
        onClick={onClose}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="m6 6 12 12M18 6 6 18"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </button>
      {ama && (
        <div className="sheet-body">
          <div className="sheet-top">
            <div className="polaroid">
              <Photo ama={ama} eager />
            </div>
            <div>
              <p className="sheet-date">
                {upcoming ? 'Coming up · ' : ''}
                {shortDate(ama.start)}
              </p>
              <h2 id="sheet-title">{ama.guest}</h2>
              {ama.tagline && <p className="sheet-tag">{ama.tagline}</p>}
              {ama.host && <p className="sheet-host">Hosted by {ama.host}</p>}
              {ama.rsvpCount > 0 && (
                <p className="sheet-host">
                  <span className="going">
                    {ama.rsvpCount.toLocaleString('en-US')}{' '}
                    {upcoming ? 'going' : 'people RSVPed'}
                  </span>
                </p>
              )}
            </div>
          </div>
          {video && (
            <div className="player">
              {playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video)}?autoplay=1&rel=0`}
                  title={ama.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                />
              ) : (
                <>
                  <img
                    src={`https://i.ytimg.com/vi/${encodeURIComponent(video)}/hqdefault.jpg`}
                    alt=""
                  />
                  <button
                    type="button"
                    aria-label={`Play the ${ama.guest} AMA`}
                    onClick={() => setPlaying(true)}
                  >
                    <span />
                  </button>
                </>
              )}
            </div>
          )}
          {!video && !upcoming && (
            <p className="no-tape">
              This one wasn't recorded. You had to be in the room.
            </p>
          )}
          <Prose desc={ama.desc} />
          <div className="sheet-actions">
            {ama.youtube && (
              <a
                className="btn btn-ghost btn-small"
                href={ama.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on YouTube
              </a>
            )}
            {upcoming && <RsvpLink ama={ama} small />}
            {!upcoming && ama.rsvp && isLuma(ama.rsvp) && (
              <a
                className="btn btn-ghost btn-small"
                href={ama.rsvp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Luma page
              </a>
            )}
            <button
              className="btn btn-ghost btn-small"
              type="button"
              onClick={copy}
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default Sheet
