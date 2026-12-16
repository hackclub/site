export function Projects() {
  return (
    <section className="hcb-projects" id="organizations">
      <div className="hcb-wrap">
        <div className="hcb-project-head">
          <div>
            <h2 className="hcb-title">Funded on HCB.</h2>
            <p className="hcb-prose">
              Projects on HCB raise over $40 million a year, with single grants as large as $5
              million.
            </p>
          </div>
          <a
            className="hcb-foot-link hcb-directory"
            href="https://hackclub.com/fiscal-sponsorship/directory"
          >
            Browse all projects
            <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </a>
        </div>
        <div className="hcb-grid">
          <a
            className="hcb-tile card card--hover link-reset"
            href="https://hcb.hackclub.com/reboot"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/reboot-bg.webp"
                alt="Printed copies of Kernel magazine"
              />
            </div>
            <div>
              <span className="badge bg-info ml-0">$400K+ raised on HCB</span>
              <h3 className="hcb-tile-name">
                Reboot
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">
                A publisher of <i>Kernel</i> magazine, with backing from Ford Foundation and Omidyar
                Network.
              </p>
            </div>
          </a>
          <a
            className="hcb-tile card card--hover link-reset"
            href="https://hcb.hackclub.com/ai-security-forum"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/ai-security-forum-bg.webp"
                alt="A panel at the DC AI Security Forum"
              />
            </div>
            <div>
              <span className="badge bg-info ml-0">Foundation-funded</span>
              <h3 className="hcb-tile-name">
                AI Security Forum
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">
                A convening where researchers and security experts work to protect advanced AI
                models.
              </p>
            </div>
          </a>
          <a
            className="hcb-tile card card--hover link-reset"
            href="https://hcb.hackclub.com/green-mountain-robotics"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/green-mountain-robotics-bg.webp"
                alt="Team 9101’s robot on the field"
              />
            </div>
            <div>
              <span className="badge bg-info ml-0">Grant &amp; donor funded</span>
              <h3 className="hcb-tile-name">
                Green Mountain Robotics
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">
                A Vermont high school team raising community grants to build robots for FIRST
                competitions.
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
