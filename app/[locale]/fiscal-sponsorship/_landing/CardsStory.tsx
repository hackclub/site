import { StoryControls } from "./StoryControls";
export function CardsStory() {
  return (
    <div className="gift-story">
      <span className="gift-description">
        A teammate issues a virtual card, spends $32 at Print Shop and replies to the charge email
        with a receipt. The email updates to show the receipt is attached.
      </span>
      <div className="gift-stage" aria-hidden="true">
        <div className="gift-web gift-order">
          <div className="gift-heading">
            Order a card{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              fillRule="evenodd"
              strokeLinejoin="round"
              strokeMiterlimit="1.414"
              aria-label="view-close"
              clipRule="evenodd"
              preserveAspectRatio="xMidYMid meet"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <g>
                <path d="M11.121,9.707c-0.39,-0.391 -1.024,-0.391 -1.414,0c-0.391,0.39 -0.391,1.024 0,1.414l4.95,4.95l-4.95,4.95c-0.391,0.39 -0.391,1.023 0,1.414c0.39,0.39 1.024,0.39 1.414,0l4.95,-4.95l4.95,4.95c0.39,0.39 1.023,0.39 1.414,0c0.39,-0.391 0.39,-1.024 0,-1.414l-4.95,-4.95l4.95,-4.95c0.39,-0.39 0.39,-1.024 0,-1.414c-0.391,-0.391 -1.024,-0.391 -1.414,0l-4.95,4.95l-4.95,-4.95Z"></path>
              </g>
            </svg>
          </div>
          <div className="gift-question">What type of card?</div>
          <div className="field--options">
            <div className="gift-virtual">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="rep"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path d="M19.22,8.687c-0.353,-1.21 -2.087,-1.21 -2.44,0c-0.406,1.393 -0.814,2.183 -1.362,2.731c-0.548,0.548 -1.338,0.956 -2.731,1.362c-1.21,0.353 -1.21,2.087 0,2.44c1.393,0.406 2.183,0.814 2.731,1.362c0.548,0.548 0.956,1.338 1.362,2.731c0.353,1.21 2.087,1.21 2.44,0c0.406,-1.393 0.814,-2.183 1.362,-2.731c0.548,-0.548 1.338,-0.956 2.731,-1.362c1.21,-0.353 1.21,-2.087 0,-2.44c-1.393,-0.406 -2.183,-0.814 -2.731,-1.362c-0.548,-0.548 -0.956,-1.338 -1.362,-2.731Zm-2.388,4.145c0.482,-0.481 0.856,-1.041 1.168,-1.688c0.312,0.647 0.686,1.207 1.168,1.688c0.482,0.482 1.041,0.856 1.688,1.168c-0.647,0.312 -1.206,0.686 -1.688,1.168c-0.482,0.482 -0.856,1.041 -1.168,1.688c-0.312,-0.647 -0.686,-1.206 -1.168,-1.688c-0.481,-0.482 -1.041,-0.856 -1.688,-1.168c0.647,-0.312 1.207,-0.686 1.688,-1.168Z"></path>
                  <path d="M12.852,19.726c-0.26,0.408 -0.444,0.76 -0.553,1.089c-0.059,0.175 -0.095,0.344 -0.11,0.511c-0.011,0.116 -0.011,0.232 0,0.348c0.015,0.167 0.052,0.336 0.11,0.513c0.109,0.328 0.293,0.679 0.553,1.087c0.029,0.046 0.058,0.092 0.089,0.138c0.215,0.327 -0.201,0.744 -0.526,0.529c-0.047,-0.031 -0.093,-0.061 -0.138,-0.09c-0.407,-0.261 -0.758,-0.446 -1.085,-0.555c-0.175,-0.059 -0.343,-0.095 -0.509,-0.11c-0.115,-0.011 -0.23,-0.011 -0.346,0c-0.166,0.015 -0.334,0.051 -0.509,0.11c-0.327,0.109 -0.678,0.294 -1.085,0.555c-0.045,0.029 -0.091,0.059 -0.137,0.09c-0.326,0.215 -0.741,-0.202 -0.526,-0.529c0.03,-0.047 0.06,-0.092 0.089,-0.138c0.256,-0.403 0.439,-0.751 0.547,-1.076c0.058,-0.174 0.095,-0.341 0.11,-0.506c0.011,-0.123 0.011,-0.244 -0.001,-0.367c-0.017,-0.165 -0.055,-0.332 -0.115,-0.506c-0.111,-0.323 -0.297,-0.669 -0.558,-1.07c-0.029,-0.045 -0.06,-0.09 -0.091,-0.136c-0.218,-0.325 0.192,-0.747 0.52,-0.535c0.047,0.03 0.093,0.06 0.139,0.088c0.415,0.26 0.771,0.443 1.103,0.55c0.177,0.057 0.347,0.092 0.516,0.105c0.109,0.009 0.217,0.009 0.326,-0.001c0.169,-0.015 0.339,-0.051 0.515,-0.11c0.331,-0.11 0.686,-0.297 1.097,-0.561c0.045,-0.029 0.091,-0.059 0.138,-0.09c0.325,-0.215 0.741,0.202 0.526,0.529c-0.018,0.027 -0.035,0.053 -0.052,0.079c-0.012,0.02 -0.025,0.039 -0.037,0.059Z"></path>
                </g>
              </svg>
              <strong>Virtual</strong>
              <small>(online-only, instant)</small>
              <span className="gift-ring"></span>
            </div>
            <div>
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
              <strong>Plastic</strong>
              <small>(mailed, 10-12 biz. days)</small>
            </div>
          </div>
          <small>Plastic cards can only be shipped within the US.</small>
          <p>
            By submitting, you agree to Stripe's <u>cardholder terms</u>. Your name, birthday, and
            contact information is shared with them and their banking partners.
          </p>
          <span className="btn gift-issue">Issue my card</span>
        </div>
        <div className="gift-device">
          <div className="gift-handset">
            <div className="gift-top">
              <svg aria-hidden="true" className="gift-icon gift-icon-chevron-back">
                <use href="/fiscal-sponsorship/landing/story/story-icons.svg#chevron-back"></use>
              </svg>
              Reboot
              <svg aria-hidden="true" className="gift-icon gift-icon-share-outline">
                <use href="/fiscal-sponsorship/landing/story/story-icons.svg#share-outline"></use>
              </svg>
            </div>
            <div className="gift-stack">
              <div className="gift-spend">
                <div className="gift-plastic">
                  •••• •••• •••• 4242
                  <div>
                    Reboot <span>Active</span>
                  </div>
                </div>
                <div className="gift-actions">
                  <span className="gift-box">
                    <svg aria-hidden="true" className="gift-icon gift-icon-freeze">
                      <use href="/fiscal-sponsorship/landing/story/story-icons.svg#freeze"></use>
                    </svg>
                    Freeze
                  </span>
                  <span className="gift-box">
                    <svg aria-hidden="true" className="gift-icon gift-icon-fire">
                      <use href="/fiscal-sponsorship/landing/story/story-icons.svg#fire"></use>
                    </svg>
                    Burn Card
                  </span>
                </div>
                <div className="gift-box gift-details">
                  <div className="gift-holder">
                    <div>
                      Reboot <small>Virtual Card</small>
                    </div>
                    <span>
                      <svg aria-hidden="true" className="gift-icon gift-icon-checkmark-circle">
                        <use href="/fiscal-sponsorship/landing/story/story-icons.svg#checkmark-circle"></use>
                      </svg>
                      Active
                    </span>
                  </div>
                  <div>
                    Card Number <span>•••• •••• •••• 4242</span>
                  </div>
                  <div>
                    Expires <span>••/••</span>
                  </div>
                  <div>
                    CVC <span>•••</span>
                  </div>
                </div>
                <div className="gift-history-label">Transaction History</div>
                <div className="gift-list">
                  <div className="gift-history">
                    <div className="gift-purchase">
                      <div className="gift-row gift-highlight">
                        <i className="gift-flash"></i>
                        <svg aria-hidden="true" className="gift-icon gift-icon-card">
                          <use href="/fiscal-sponsorship/landing/story/story-icons.svg#card"></use>
                        </svg>
                        <span>Print Shop</span>
                        -$32.00
                      </div>
                    </div>
                    <div className="gift-row">
                      <svg aria-hidden="true" className="gift-icon gift-icon-card">
                        <use href="/fiscal-sponsorship/landing/story/story-icons.svg#card"></use>
                      </svg>
                      <span>Office Depot</span>
                      -$30.00
                    </div>
                    <div className="gift-row">
                      <svg aria-hidden="true" className="gift-icon gift-icon-card">
                        <use href="/fiscal-sponsorship/landing/story/story-icons.svg#card"></use>
                      </svg>
                      <span>USPS</span>
                      -$55.00
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="gift-mail">
          <img src="/fiscal-sponsorship/landing/story/icon.png" alt="" width="40" height="40" />

          <p>
            A charge of -$32.00 at 'Print Shop' occurred on your card for Reboot ending in 4242.
          </p>
          <div className="gift-stack gift-status">
            <img
              alt=""
              className="gift-missing"
              src="/fiscal-sponsorship/landing/receipt_status_upload.png"
            />
            <img
              alt=""
              className="gift-attached"
              src="/fiscal-sponsorship/landing/receipt_status_uploaded.png"
            />
          </div>
          <p>
            Alternatively, <em>reply to this email with an image or PDF receipt attached</em>. When
            responding with a receipt, include a line beginning with <em>@rename</em> to rename the
            transaction or with <em>@tag</em> to tag the transaction.
          </p>
          <img alt="" className="gift-reply" src="/fiscal-sponsorship/landing/receipt.webp" />

          <div className="gift-footer">
            HCB |<u>hcb@hackclub.com</u>|<u>+1 (844) 237 2290</u>
            <p>
              Hack Club is an open source and financially transparent{" "}
              <span className="whitespace-nowrap">501(c)(3)</span> nonprofit. Our EIN is 81-2908499.
              By the students, for the students.
            </p>
          </div>
        </div>
      </div>
      <StoryControls steps={["Issue", "Card", "Spend", "Receipt"]} />
    </div>
  );
}
