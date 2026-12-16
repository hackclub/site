export function StoryControls({ steps }: { steps: readonly string[] }) {
  return (
    <div className="gift-controls">
      <button
        type="button"
        data-toggle
        data-pause="Pause animation"
        data-play="Play animation"
        aria-label="Pause animation"
      >
        <svg aria-hidden="true" className="gift-icon gift-icon-pause">
          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#pause"></use>
        </svg>
        <svg aria-hidden="true" className="gift-icon gift-icon-play">
          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#play"></use>
        </svg>
      </button>
      {steps.map((step, index) => (
        <button key={step} type="button" data-step={index}>
          {step}
          <span>
            <span className="gift-progress" />
          </span>
        </button>
      ))}
      <button type="button" data-replay aria-label="Replay animation">
        <svg aria-hidden="true" className="gift-icon gift-icon-refresh">
          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#refresh"></use>
        </svg>
      </button>
    </div>
  );
}
