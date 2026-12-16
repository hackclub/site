export function Testimonials() {
  return (
    <section className="hcb-testimonials" aria-label="What project leaders say about HCB">
      <div className="hcb-wrap hcb-quotes">
        <figure className="hcb-quote">
          <blockquote>
            “HCB’s platform has made it possible to scale Reboot’s team and operations in a way that
            would be otherwise impossible. The platform is extremely transparent and easy to use;
            and the team is incredibly kind and responsive.”
          </blockquote>
          <figcaption>
            <img alt="" src="/fiscal-sponsorship/quotes/jasmine-sun.webp" />
            <div>
              <strong>Jasmine Sun</strong>
              <span className="hcb-raised">$400K+ raised on HCB</span> Co-founder of{" "}
              <a href="https://joinreboot.org/">Reboot</a> <span>(Ford, Omidyar)</span>
            </div>
          </figcaption>
        </figure>
        <figure className="hcb-quote">
          <blockquote>
            “HCB has been an excellent fiscal sponsor that we now routinely suggest to others. Their
            platform, and especially their amazingly, weirdly speedy team, has made our work a
            breeze.”
          </blockquote>
          <figcaption>
            <img
              alt=""
              src="/fiscal-sponsorship/quotes/richard-littauer.webp"
              width="256"
              height="256"
            />
            <div>
              <strong>Richard Littauer</strong>
              <span className="hcb-raised">$1.1M+ raised on HCB</span> Co-organizer of{" "}
              <a href="https://curioss.org/">CURIOSS</a> <span>(Alfred P. Sloan Foundation)</span>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
