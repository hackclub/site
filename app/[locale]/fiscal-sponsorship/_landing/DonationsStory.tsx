import { StoryControls } from "./StoryControls";
export function DonationsStory() {
  return (
    <div className="gift-story">
      <span className="gift-description">
        Alex Example gives $50 to Reboot and receives an email receipt. The balance rises from
        $1,200 to $1,250. Sam Rivera makes another $25 donation by tapping a card on the team’s
        iPhone.
      </span>
      <div className="gift-stage" aria-hidden="true">
        <div className="gift-form">
          <div className="gift-tabs">
            <span>One-time</span>
            <span>Monthly</span>
          </div>
          <div className="gift-sheet">
            <div className="gift-name">
              Your name
              <div className="gift-input">
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>Alex Example</span>
                </span>
              </div>
            </div>
            <div className="gift-email">
              Your email{" "}
              <small>
                Reboot will send a receipt here for your tax records, and may use it to communicate
                with you.
              </small>
              <div className="gift-input">
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>alex@example.org</span>
                </span>
              </div>
            </div>
            <div className="gift-note">
              Message <small>Optionally include a note.</small>
              <div className="gift-input">
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>Keep up the good work!</span>
                </span>
              </div>
            </div>
            <div className="gift-amount">
              Donation amount
              <div>
                <b>$</b>
                <div className="gift-input">
                  <i className="gift-focus"></i>
                  <span className="gift-text">
                    <span>50.00</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="gift-check">I&#x27;m receiving goods for this donation.</div>
            <div className="gift-check">
              <span className="gift-stack">
                <span className="gift-zero">Add $0.00 to cover all fees</span>
                <span className="gift-fee">Add $3.77 to cover all fees</span>
              </span>
            </div>
            <div className="gift-continue">Continue →</div>
          </div>
        </div>

        <div className="gift-mail">
          <img src="/fiscal-sponsorship/landing/story/icon.png" alt="" width="40" height="40" />

          <p>Hi Alex Example,</p>
          <p>
            Thank you for your generous donation of $50.00 to Reboot. Please consider this email a
            receipt for your gift.
          </p>
          <p>
            This charge will show up on your statement as <strong>HCB* Reboot</strong>.
          </p>
          <p>
            Reboot is fiscally sponsored by Hack Club, a{" "}
            <span className="whitespace-nowrap">501(c)(3)</span> nonprofit. Our EIN is 81-2908499.
            Per IRS guidelines, you agree that no goods or services will be provided in return for
            this gift.
          </p>
          <p>
            If you have any questions or concerns, please reply directly to this email and our
            financial operations team will assist.
          </p>
          <p>
            Best regards,
            <br />
            The HCB Team
          </p>

          <div className="gift-footer">
            HCB |<u>hcb@hackclub.com</u>|<u>+1 (844) 237 2290</u>
            <p>
              Hack Club is an open source and financially transparent{" "}
              <span className="whitespace-nowrap">501(c)(3)</span> nonprofit. Our EIN is 81-2908499.
              By the students, for the students.
            </p>
          </div>
        </div>
        <div className="gift-device">
          <div className="gift-handset">
            <div className="gift-overview">
              <div className="gift-top">
                <svg aria-hidden="true" className="gift-icon gift-icon-chevron-back">
                  <use href="/fiscal-sponsorship/landing/story/story-icons.svg#chevron-back"></use>
                </svg>
                Reboot
                <svg aria-hidden="true" className="gift-icon gift-icon-share-outline">
                  <use href="/fiscal-sponsorship/landing/story/story-icons.svg#share-outline"></use>
                </svg>
              </div>
              <div className="gift-account">
                <div className="gift-box gift-balance">
                  <div>Account Balance</div>
                  <div className="gift-counter">
                    <div>
                      <span>$1,200.00</span>
                      <span>$1,205.00</span>
                      <span>$1,210.00</span>
                      <span>$1,215.00</span>
                      <span>$1,220.00</span>
                      <span>$1,225.00</span>
                      <span>$1,230.00</span>
                      <span>$1,235.00</span>
                      <span>$1,240.00</span>
                      <span>$1,245.00</span>
                      <span>$1,250.00</span>
                    </div>
                  </div>
                  <svg viewBox="0 0 350 140">
                    <defs>
                      <linearGradient id="gift-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop stopColor="#33d6a6" stopOpacity=".4"></stop>
                        <stop offset="1" stopColor="#33d6a6" stopOpacity=".05"></stop>
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,91.1 L14,91.1 L28,94.6 L42,71.4 L56,71.4 L70,75.8 L84,75.8 L98,52.4 L112,55.1 L126,56.7 L140,56.7 L154,58.4 L168,32.2 L182,32.2 L196,38.7 L210,38.7 L224,41.4 L238,14.2 L252,14.2 L266,20.2 L280,20.2 L294,3.8 L308,3.8 L322,7.1 L336,7.1 L350,2.0 L350,140 L0,140 Z"
                      fill="url(#gift-fill)"
                    ></path>
                    <path
                      d="M0,91.1 L14,91.1 L28,94.6 L42,71.4 L56,71.4 L70,75.8 L84,75.8 L98,52.4 L112,55.1 L126,56.7 L140,56.7 L154,58.4 L168,32.2 L182,32.2 L196,38.7 L210,38.7 L224,41.4 L238,14.2 L252,14.2 L266,20.2 L280,20.2 L294,3.8 L308,3.8 L322,7.1 L336,7.1 L350,2.0"
                      fill="none"
                      stroke="#33d6a6"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <div className="gift-chips">
                  <span className="gift-box">
                    <svg aria-hidden="true" className="gift-icon gift-icon-briefcase">
                      <use href="/fiscal-sponsorship/landing/story/story-icons.svg#briefcase"></use>
                    </svg>
                    Check Deposits
                  </span>
                  <span className="gift-box">
                    <svg aria-hidden="true" className="gift-icon gift-icon-bank-circle">
                      <use href="/fiscal-sponsorship/landing/story/story-icons.svg#bank-circle"></use>
                    </svg>
                    Account Numbers
                  </span>
                  <span className="gift-box">
                    <svg aria-hidden="true" className="gift-icon gift-icon-support">
                      <use href="/fiscal-sponsorship/landing/story/story-icons.svg#support"></use>
                    </svg>
                    Collect Donations
                  </span>
                </div>
                <div className="gift-box">
                  <div className="gift-recent">
                    Recent transactions{" "}
                    <span>
                      See all
                      <svg aria-hidden="true" className="gift-icon gift-icon-chevron-forward">
                        <use href="/fiscal-sponsorship/landing/story/story-icons.svg#chevron-forward"></use>
                      </svg>
                    </span>
                  </div>
                  <div className="gift-list">
                    <div className="gift-ledger">
                      <div className="gift-credit">
                        <div className="gift-row gift-income gift-highlight">
                          <i className="gift-flash"></i>
                          <svg aria-hidden="true" className="gift-icon gift-icon-support">
                            <use href="/fiscal-sponsorship/landing/story/story-icons.svg#support"></use>
                          </svg>
                          <span>Donation from Alex Example</span> $50.00
                        </div>
                      </div>
                      <div className="gift-row">
                        <svg aria-hidden="true" className="gift-icon gift-icon-briefcase">
                          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#briefcase"></use>
                        </svg>
                        <span>Workshop supplies</span>
                        -$30.00
                      </div>
                      <div className="gift-row gift-income">
                        <svg aria-hidden="true" className="gift-icon gift-icon-support">
                          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#support"></use>
                        </svg>
                        <span>Anonymous donation</span> $150.00
                      </div>
                      <div className="gift-row">
                        <svg aria-hidden="true" className="gift-icon gift-icon-briefcase">
                          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#briefcase"></use>
                        </svg>
                        <span>Venue rental</span>
                        -$55.00
                      </div>
                      <div className="gift-row gift-income">
                        <svg aria-hidden="true" className="gift-icon gift-icon-support">
                          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#support"></use>
                        </svg>
                        <span>Anonymous donation</span> $250.00
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="gift-process">
              <div className="gift-top">
                <span>Done</span> Process Donation
              </div>
              <div className="gift-stack">
                <div className="gift-ready">
                  <div className="gift-disc">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      fill="currentColor"
                      fillRule="evenodd"
                      strokeLinejoin="round"
                      strokeMiterlimit="1.414"
                      aria-label="card"
                      clipRule="evenodd"
                      preserveAspectRatio="xMidYMid meet"
                      viewBox="0 0 32 32"
                      aria-hidden="true"
                    >
                      <g>
                        <path
                          fillRule="evenodd"
                          d="M25.709 21.048C25.95 19.836 26 18.256 26 16c0-2.256-.05-3.836-.291-5.048-.216-1.11-.533-1.577-.864-1.853-.384-.32-1.094-.641-2.597-.844C20.717 8.046 18.726 8 16 8c-2.725 0-4.717.046-6.248.255-1.503.203-2.213.524-2.597.844-.331.276-.648.743-.864 1.853C6.05 12.164 6 13.744 6 16c0 2.256.05 3.836.291 5.048.216 1.11.533 1.577.864 1.853.384.32 1.094.641 2.597.843 1.531.21 3.523.256 6.248.256 2.726 0 4.717-.046 6.248-.256 1.503-.202 2.213-.523 2.597-.843.331-.276.648-.743.864-1.853zM16 26c11 0 12-.833 12-10S27 6 16 6 4 6.833 4 16s1 10 12 10z"
                          clipRule="evenodd"
                        ></path>
                        <path d="M6 11h20v4H6z"></path>
                      </g>
                    </svg>
                  </div>
                  Donation amount
                  <div className="gift-total">$25.00</div>
                  from Sam Rivera
                  <div className="gift-bottom">
                    <div className="gift-tap">Tap to Pay on iPhone</div>
                    <div>Show QR Code</div>
                  </div>
                </div>
                <div className="gift-success">
                  <div className="gift-disc">
                    <svg className="gift-icon">
                      <use href="/fiscal-sponsorship/landing/story/story-icons.svg#checkmark-circle"></use>
                    </svg>
                  </div>
                  <strong>$25.00</strong>
                  <b>Thank you, Sam Rivera!</b> Donation completed successfully
                  <div className="gift-sent">
                    <div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        fill="currentColor"
                        fillRule="evenodd"
                        strokeLinejoin="round"
                        strokeMiterlimit="1.414"
                        aria-label="email"
                        clipRule="evenodd"
                        preserveAspectRatio="xMidYMid meet"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                      >
                        <g>
                          <path d="M25.709,21.048c0.241,-1.212 0.291,-2.792 0.291,-5.048c0,-2.256 -0.05,-3.836 -0.291,-5.048c-0.216,-1.11 -0.533,-1.577 -0.864,-1.853c-0.384,-0.32 -1.094,-0.641 -2.597,-0.844c-1.531,-0.209 -3.522,-0.255 -6.248,-0.255c-2.725,0 -4.717,0.046 -6.248,0.255c-1.503,0.203 -2.213,0.524 -2.597,0.844c-0.331,0.276 -0.648,0.743 -0.864,1.853c-0.241,1.212 -0.291,2.792 -0.291,5.048c0,2.256 0.05,3.836 0.291,5.048c0.216,1.11 0.533,1.577 0.864,1.853c0.384,0.32 1.094,0.641 2.597,0.843c1.531,0.21 3.523,0.256 6.248,0.256c2.726,0 4.717,-0.046 6.248,-0.256c1.503,-0.202 2.213,-0.523 2.597,-0.843c0.331,-0.276 0.648,-0.743 0.864,-1.853Zm-9.709,4.952c11,0 12,-0.833 12,-10c0,-9.167 -1,-10 -12,-10c-11,0 -12,0.833 -12,10c0,9.167 1,10 12,10Zm-8.651,-14.774c0.411,-0.344 1.023,-0.289 1.366,0.124c1.335,1.601 5.617,5.318 7.285,6.592c1.696,-1.296 5.931,-4.963 7.285,-6.592c0.343,-0.413 0.955,-0.468 1.366,-0.124c0.412,0.344 0.467,0.957 0.124,1.37c-0.695,0.838 -2.02,2.129 -3.429,3.404c1.409,1.275 2.734,2.566 3.429,3.404c0.343,0.412 0.288,1.026 -0.124,1.37c-0.411,0.344 -1.023,0.289 -1.366,-0.124c-0.662,-0.798 -2.015,-2.083 -3.422,-3.339c-1.102,0.95 -2.137,1.789 -2.841,2.291c-0.302,0.213 -0.644,0.398 -1.022,0.398c-0.378,0 -0.72,-0.185 -1.021,-0.398c-0.691,-0.492 -1.728,-1.335 -2.835,-2.292c-1.414,1.264 -2.775,2.556 -3.429,3.34c-0.343,0.413 -0.955,0.468 -1.366,0.124c-0.411,-0.344 -0.467,-0.957 -0.124,-1.37l0.001,-0.001c0.683,-0.822 2.018,-2.119 3.436,-3.403c-1.418,-1.284 -2.753,-2.582 -3.436,-3.403l-0.001,-0.001c-0.343,-0.413 -0.287,-1.026 0.124,-1.37Z"></path>
                        </g>
                      </svg>{" "}
                      Receipt sent to
                    </div>
                    <b>sam@example.org</b>
                  </div>
                  <div className="gift-bottom">
                    <div>Done</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="gift-plastic gift-contactless">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              fillRule="evenodd"
              strokeLinejoin="round"
              strokeMiterlimit="1.414"
              aria-label="bank-account"
              clipRule="evenodd"
              preserveAspectRatio="xMidYMid meet"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <g>
                <path d="M16.194 8.096A2.397 2.397 0 0 0 16 8.018V6c.358 0 .735.149.997.264.297.13.676.326 1.077.555a37.817 37.817 0 0 1 2.878 1.864c2.15 1.518 2.548 1.817 4.755 3.61a.999.999 0 1 1-1.414 1.414C22 12 21.9 11.799 19.798 10.317a35.088 35.088 0 0 0-2.716-1.761 9.091 9.091 0 0 0-.888-.46zM15.806 8.096c.09-.04.153-.064.194-.078V6c-.358 0-.735.149-.997.264-.297.13-.676.326-1.077.555a37.817 37.817 0 0 0-2.878 1.864C8.9 10.201 8.5 10.5 6.293 12.293a.999.999 0 1 0 1.414 1.414c2.294-1.707 2.394-1.908 4.495-3.39a35.088 35.088 0 0 1 2.716-1.761c.365-.209.65-.357.888-.46zM7 24a1 1 0 0 1 1-1h16a1 1 0 0 1 0 2H8a1 1 0 0 1-1-1z"></path>
                <path
                  fillRule="evenodd"
                  d="M16 22a1 1 0 0 1-1-1v-7a1 1 0 0 1 2 0v7a1 1 0 0 1-1 1zM21 22a1 1 0 0 1-1-1v-7a1 1 0 0 1 2 0v7a1 1 0 0 1-1 1zM11 22a1 1 0 0 1-1-1v-7a1 1 0 0 1 2 0v7a1 1 0 0 1-1 1z"
                  clipRule="evenodd"
                ></path>
              </g>
            </svg>
            <svg viewBox="0 0 197 131" fill="#d1cab9">
              <rect width="197" height="131" rx="26" />
              <path
                d="M0 26H47Q71 26 71 50V77Q71 101 47 101H0M197 29H149Q125 29 125 53V80Q125 104 149 104H197M71 0V131M125 0V131M0 47H71M0 83H71M125 47H197M125 83H197"
                fill="none"
                stroke="#6f6666"
                strokeWidth="4"
              />
            </svg>
            •••• •••• •••• 1234
            <div>
              Sam Rivera <span>Active</span>
            </div>
          </div>
        </div>
      </div>
      <StoryControls steps={["Donation", "Receipt", "Balance", "Card"]} />
    </div>
  );
}
