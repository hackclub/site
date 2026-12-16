import { useRef, useState } from 'react'

const PLAYLIST =
  'https://www.youtube.com/playlist?list=PLbNbddgD-XxECYwLaHxbbMf5bx7_M6ps5'

const Blank = ({ value, hint }: { value: string; hint: string }) =>
  value.trim() ? <>{value.trim()}</> : <mark>{hint}</mark>

const Kit = ({ guests }: { guests: string[] }) => {
  const [form, setForm] = useState({ guest: '', made: '', me: '', age: '' })
  const [label, setLabel] = useState('Copy draft')
  const draft = useRef<HTMLPreElement>(null)

  const field = (name: keyof typeof form) => ({
    name,
    value: form[name],
    onChange: event => setForm({ ...form, [name]: event.target.value })
  })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft.current.textContent)
      setLabel('Copied. Rewrite it a bit')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(draft.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setLabel('Selected. Press Ctrl+C')
    }
    setTimeout(() => setLabel('Copy draft'), 2600)
  }

  return (
    <div className="kit">
      <form
        className="kit-form"
        noValidate
        onSubmit={event => event.preventDefault()}
      >
        <h3>Cold email kit</h3>
        <p className="kit-sub">
          Fill in the blanks and you get a first draft. Rewrite it until it
          sounds like you.
        </p>
        <label>
          Who are you emailing?
          <input {...field('guest')} maxLength={80} placeholder="Their name" />
        </label>
        <label>
          What did they make that you care about?
          <input
            {...field('made')}
            maxLength={140}
            placeholder="the terminal I use every day"
          />
        </label>
        <div className="kit-row">
          <label>
            Your first name
            <input {...field('me')} maxLength={40} placeholder="You" />
          </label>
          <label>
            Your age
            <input
              {...field('age')}
              inputMode="numeric"
              maxLength={2}
              placeholder="16"
            />
          </label>
        </div>
      </form>
      <div className="kit-out">
        <pre ref={draft} tabIndex={0}>
          Subject: Would you do a 45-minute Q&A with a room full of teenage
          hackers?{'\n\n'}Hi <Blank value={form.guest} hint="their name" />,
          {'\n\n'}I'm <Blank value={form.me} hint="your name" />,{' '}
          <Blank value={form.age} hint="age" />, and I'm part of Hack Club, a
          nonprofit community of teenagers who build things: games, hardware,
          websites, the occasional rocket.{'\n\n'}I'm writing because of{' '}
          <Blank value={form.made} hint="the thing they made" />. It's a big
          part of why I wanted to reach out to you in particular.{'\n\n'}We run
          live AMAs where someone we admire joins a video call and teenagers ask
          whatever they're curious about. Past guests include{' '}
          {guests.join(', ')}. It's casual: about 45 minutes, no slides, no
          prep.{'\n\n'}Would you be up for one? We'd work completely around your
          schedule and time zone.{'\n\n'}Past AMAs: {PLAYLIST}
          {'\n'}About us: https://hackclub.com{'\n\n'}Thanks for reading this
          far,{'\n'}
          <Blank value={form.me} hint="your name" />
        </pre>
        <div className="kit-actions">
          <button
            className="btn btn-cream btn-small"
            type="button"
            onClick={copy}
          >
            {label}
          </button>
          <a
            className="btn btn-ghost btn-small"
            href="https://hackclub.dari.zone/advice/amas"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the community guide
          </a>
        </div>
      </div>
    </div>
  )
}

export default Kit
