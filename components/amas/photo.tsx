import { useEffect, useRef, useState } from 'react'
import { Ama } from '../../lib/amas'

const TINTS = ['#7a2338', '#3b3a7a', '#2f5d50', '#6a3b78', '#7a4a23', '#2c4f73']

const initials = (name: string) => {
  const words = name
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
  const first = words[0]?.[0] ?? '?'
  const last = words.length > 1 ? words[words.length - 1][0] : ''
  return (first + last).toUpperCase()
}

const Photo = ({ ama, eager = false }: { ama: Ama; eager?: boolean }) => {
  const [broken, setBroken] = useState(false)
  const img = useRef<HTMLImageElement>(null)
  let hash = 0
  for (const ch of ama.guest) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0

  useEffect(() => {
    setBroken(false)
    const node = img.current
    if (node && node.complete && node.naturalWidth === 0) setBroken(true)
  }, [ama.image])

  return (
    <div className="ph" style={{ background: TINTS[hash % TINTS.length] }}>
      {ama.image && !broken ? (
        <img
          ref={img}
          src={ama.image}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
        />
      ) : (
        <span className="initials">{initials(ama.guest)}</span>
      )}
    </div>
  )
}

export default Photo
