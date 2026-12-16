export function Closing() {
  return (
    <section className="hcb-closing" aria-label="Apply for fiscal sponsorship">
      <div className="hcb-wrap">
        <h2 className="hcb-title">Apply before your next grant deadline.</h2>
        <p className="hcb-prose hcb-closing-sub">
          Tell us what you’re building and who’s funding it. We’ll help you get ready to accept
          grants.
        </p>
        <div className="hcb-closing-actions">
          <a className="btn bg-primary gap-2" href="https://hcb.hackclub.com/applications/new">
            Apply now
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </a>
          <a className="hcb-foot-link fontBold" href="mailto:hcb@hackclub.com">
            Talk to our team
            <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-er" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
