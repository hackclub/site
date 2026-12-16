export function About() {
  return (
    <section className="hcb-about">
      <div className="hcb-wrap">
        <div className="hcb-about-inner">
          <div className="hcb-paperpic hcb-taped hcb-image-story">
            <img
              src="/assets/hero_photo9.webp"
              alt="Teenagers gathered around a long worktable at a Hack Club event"
            />
          </div>
          <div className="hcb-summary">
            <h2 className="hcb-title">Run by The Hack Foundation.</h2>
            <p className="hcb-prose">
              HCB is operated by The Hack Foundation (EIN 81-2908499), a{" "}
              <span className="whitespace-nowrap">501(c)(3)</span> public charity with five
              consecutive clean CPA audits.
            </p>
            <p className="hcb-prose">
              Started at Hack Club in 2018, the same open-source platform now powers
              multi-million-dollar research groups, publications, and student teams.
            </p>
            <div className="hcb-about-actions">
              <a className="hcb-foot-link" href="https://hackclub.com/">
                Meet Hack Club
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a className="hcb-foot-link" href="https://github.com/hackclub/hcb">
                HCB on GitHub
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
