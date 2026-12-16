import { StoryControls } from "./StoryControls";
export function ContractorsStory() {
  return (
    <div className="gift-story">
      <span className="gift-description">
        Reboot offers Maya Chen $750 to illustrate a magazine cover. After Reboot signs and HCB
        reviews the contract, Maya submits tax information, signs and adds a payout method. Reboot
        approves her invoice and HCB pays her by ACH.
      </span>
      <div className="gift-stage" aria-hidden="true">
        <div className="gift-web gift-contract">
          <div className="gift-question">Recipient</div>
          <div className="card gift-recipient">
            <span>MC</span>
            <div>
              <strong>Maya Chen</strong>
              <br />
              maya@example.org
            </div>
            <small>Edit</small>
          </div>
          <div className="gift-question">Contract details</div>
          <div className="card gift-terms">
            <div className="gift-role">
              Title
              <div className="gift-input">
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>Illustrator</span>
                </span>
              </div>
            </div>
            <div className="gift-rate">
              Rate
              <div>
                <div className="gift-rate-type">
                  Recurring <span>Fixed</span>
                </div>
                <div className="gift-input">
                  $<i className="gift-focus"></i>
                  <span className="gift-text">
                    <span>750.00</span>
                  </span>
                </div>
                / whole contract
              </div>
            </div>
            <div>
              Duration{" "}
              <div className="gift-input">
                <span className="gift-dates">2026-12-01 &nbsp; to &nbsp; 2026-12-14</span>
              </div>
            </div>
            <div className="gift-purpose">
              Purpose
              <div className="gift-input">
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>Winter issue cover</span>
                </span>
              </div>
            </div>
            <div>
              Manager{" "}
              <div className="gift-input">
                Alex Lee{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="currentColor"
                  fillRule="evenodd"
                  strokeLinejoin="round"
                  strokeMiterlimit="1.414"
                  aria-label="down-caret"
                  clipRule="evenodd"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <g>
                    <path
                      d="M 0.359841 9.01822C 0.784113 9.37178 1.41467 9.31446 1.76823 8.8902C 3.14518 7.2451 6.52975 3.42464 8.25002 2.11557C 9.99919 3.44663 13.335 7.21555 14.7318 8.8902C 15.0854 9.31446 15.7159 9.37178 16.1402 9.01822C 16.5645 8.66466 16.6215 8.03371 16.2679 7.60943C 14.7363 5.76983 11.2749 1.80977 9.30351 0.408618C 8.99227 0.190441 8.64018 0 8.25002 0C 7.85987 0 7.50778 0.190441 7.19654 0.408618C 5.26486 1.78153 1.73514 5.80788 0.232849 7.60856L 0.231804 7.60982C -0.12176 8.03409 -0.0644362 8.66466 0.359841 9.01822Z"
                      transform="translate(7.12506 20.6251) scale(1 -1)"
                    ></path>
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <span className="btn gift-continue">
            Continue{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="#8492a6"
              fillRule="evenodd"
              strokeLinejoin="round"
              strokeMiterlimit="1.414"
              aria-label="view-forward"
              clipRule="evenodd"
              preserveAspectRatio="xMidYMid meet"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <path d="M12.982,23.89c-0.354,-0.424 -0.296,-1.055 0.128,-1.408c1.645,-1.377 5.465,-4.762 6.774,-6.482c-1.331,-1.749 -5.1,-5.085 -6.774,-6.482c-0.424,-0.353 -0.482,-0.984 -0.128,-1.408c0.353,-0.425 0.984,-0.482 1.409,-0.128c1.839,1.532 5.799,4.993 7.2,6.964c0.219,0.312 0.409,0.664 0.409,1.054c0,0.39 -0.19,0.742 -0.409,1.053c-1.373,1.932 -5.399,5.462 -7.2,6.964l-0.001,0.001c-0.424,0.354 -1.055,0.296 -1.408,-0.128Z"></path>
            </svg>
          </span>
        </div>

        <div className="gift-web gift-onboarding">
          <div className="gift-question">Welcome, Maya Chen!</div>
          <p>Reboot is onboarding you as a contractor through HCB.</p>
          <div className="gift-question">Onboarding</div>
          <div className="card">
            <div className="gift-task">
              <span className="gift-stack">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="gift-done"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M20.5931 4.91055C20.8079 4.99963 21.0371 5.04641 21.2693 5.05872C22.6967 5.13438 24.1021 5.71735 25.1924 6.80761C26.2827 7.89788 26.8656 9.30334 26.9413 10.7307C26.9536 10.9629 27.0004 11.1921 27.0895 11.4069C27.1783 11.6212 27.3075 11.8168 27.4626 11.9893C28.4184 13.0521 29 14.4581 29 16C29 17.5419 28.4184 18.9479 27.4626 20.0107C27.3075 20.1832 27.1783 20.3788 27.0895 20.5931C27.0004 20.8079 26.9536 21.0371 26.9413 21.2693C26.8656 22.6967 26.2827 24.1021 25.1924 25.1924C24.1021 26.2827 22.6967 26.8656 21.2693 26.9413C21.0371 26.9536 20.8079 27.0004 20.5931 27.0894C20.3788 27.1783 20.1832 27.3075 20.0107 27.4626C18.9479 28.4184 17.5419 29 16 29C14.4581 29 13.0521 28.4184 11.9893 27.4626C11.8168 27.3075 11.6212 27.1783 11.4069 27.0894C11.1921 27.0004 10.9629 26.9536 10.7307 26.9413C9.30333 26.8656 7.89788 26.2826 6.80762 25.1924C5.71737 24.1021 5.13441 22.6967 5.05873 21.2694C5.04642 21.0372 4.99964 20.8079 4.91056 20.5931C4.82167 20.3788 4.69254 20.1832 4.53737 20.0107C3.58159 18.9479 3 17.5419 3 16C3 14.4581 3.58159 13.0521 4.53737 11.9893C4.69254 11.8168 4.82167 11.6212 4.91056 11.4069C4.99964 11.1921 5.04642 10.9628 5.05873 10.7306C5.13441 9.3033 5.71737 7.89786 6.80762 6.80761C7.89788 5.71735 9.30333 5.13439 10.7307 5.05872C10.9629 5.04641 11.1921 4.99963 11.4069 4.91055C11.6212 4.82167 11.8168 4.69255 11.9893 4.53739C13.0521 3.5816 14.4581 3 16 3C17.5419 3 18.9479 3.5816 20.0107 4.53739C20.1832 4.69255 20.3788 4.82167 20.5931 4.91055ZM9.70699 17.082C9.31699 16.692 9.31699 16.058 9.70699 15.668L10.043 15.332C10.433 14.942 11.067 14.942 11.457 15.332L14 17.875L20.543 11.332C20.933 10.942 21.567 10.942 21.957 11.332L22.293 11.668C22.683 12.058 22.683 12.692 22.293 13.082L14.707 20.668C14.317 21.058 13.683 21.058 13.293 20.668L9.70699 17.082Z"
                  ></path>
                </svg>
              </span>
              <div>
                <strong>Sign the contract</strong>
                <small>
                  <strong>Alex Lee</strong> · Starts the onboarding process
                </small>
              </div>
              <div className="gift-stack">
                <span className="gift-done">Done</span>
              </div>
            </div>
            <div className="gift-task">
              <span className="gift-stack">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="gift-done"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M20.5931 4.91055C20.8079 4.99963 21.0371 5.04641 21.2693 5.05872C22.6967 5.13438 24.1021 5.71735 25.1924 6.80761C26.2827 7.89788 26.8656 9.30334 26.9413 10.7307C26.9536 10.9629 27.0004 11.1921 27.0895 11.4069C27.1783 11.6212 27.3075 11.8168 27.4626 11.9893C28.4184 13.0521 29 14.4581 29 16C29 17.5419 28.4184 18.9479 27.4626 20.0107C27.3075 20.1832 27.1783 20.3788 27.0895 20.5931C27.0004 20.8079 26.9536 21.0371 26.9413 21.2693C26.8656 22.6967 26.2827 24.1021 25.1924 25.1924C24.1021 26.2827 22.6967 26.8656 21.2693 26.9413C21.0371 26.9536 20.8079 27.0004 20.5931 27.0894C20.3788 27.1783 20.1832 27.3075 20.0107 27.4626C18.9479 28.4184 17.5419 29 16 29C14.4581 29 13.0521 28.4184 11.9893 27.4626C11.8168 27.3075 11.6212 27.1783 11.4069 27.0894C11.1921 27.0004 10.9629 26.9536 10.7307 26.9413C9.30333 26.8656 7.89788 26.2826 6.80762 25.1924C5.71737 24.1021 5.13441 22.6967 5.05873 21.2694C5.04642 21.0372 4.99964 20.8079 4.91056 20.5931C4.82167 20.3788 4.69254 20.1832 4.53737 20.0107C3.58159 18.9479 3 17.5419 3 16C3 14.4581 3.58159 13.0521 4.53737 11.9893C4.69254 11.8168 4.82167 11.6212 4.91056 11.4069C4.99964 11.1921 5.04642 10.9628 5.05873 10.7306C5.13441 9.3033 5.71737 7.89786 6.80762 6.80761C7.89788 5.71735 9.30333 5.13439 10.7307 5.05872C10.9629 5.04641 11.1921 4.99963 11.4069 4.91055C11.6212 4.82167 11.8168 4.69255 11.9893 4.53739C13.0521 3.5816 14.4581 3 16 3C17.5419 3 18.9479 3.5816 20.0107 4.53739C20.1832 4.69255 20.3788 4.82167 20.5931 4.91055ZM9.70699 17.082C9.31699 16.692 9.31699 16.058 9.70699 15.668L10.043 15.332C10.433 14.942 11.067 14.942 11.457 15.332L14 17.875L20.543 11.332C20.933 10.942 21.567 10.942 21.957 11.332L22.293 11.668C22.683 12.058 22.683 12.692 22.293 13.082L14.707 20.668C14.317 21.058 13.683 21.058 13.293 20.668L9.70699 17.082Z"
                  ></path>
                </svg>
              </span>
              <div>
                <strong>HCB team review</strong>
                <small>
                  <strong>HCB team</strong> · The contractor is emailed once HCB signs
                </small>
              </div>
              <div className="gift-stack">
                <span className="gift-done">Done</span>
              </div>
            </div>
            <div className="gift-task">
              <span className="gift-stack">
                <span className="gift-number">3</span>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="gift-done"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M20.5931 4.91055C20.8079 4.99963 21.0371 5.04641 21.2693 5.05872C22.6967 5.13438 24.1021 5.71735 25.1924 6.80761C26.2827 7.89788 26.8656 9.30334 26.9413 10.7307C26.9536 10.9629 27.0004 11.1921 27.0895 11.4069C27.1783 11.6212 27.3075 11.8168 27.4626 11.9893C28.4184 13.0521 29 14.4581 29 16C29 17.5419 28.4184 18.9479 27.4626 20.0107C27.3075 20.1832 27.1783 20.3788 27.0895 20.5931C27.0004 20.8079 26.9536 21.0371 26.9413 21.2693C26.8656 22.6967 26.2827 24.1021 25.1924 25.1924C24.1021 26.2827 22.6967 26.8656 21.2693 26.9413C21.0371 26.9536 20.8079 27.0004 20.5931 27.0894C20.3788 27.1783 20.1832 27.3075 20.0107 27.4626C18.9479 28.4184 17.5419 29 16 29C14.4581 29 13.0521 28.4184 11.9893 27.4626C11.8168 27.3075 11.6212 27.1783 11.4069 27.0894C11.1921 27.0004 10.9629 26.9536 10.7307 26.9413C9.30333 26.8656 7.89788 26.2826 6.80762 25.1924C5.71737 24.1021 5.13441 22.6967 5.05873 21.2694C5.04642 21.0372 4.99964 20.8079 4.91056 20.5931C4.82167 20.3788 4.69254 20.1832 4.53737 20.0107C3.58159 18.9479 3 17.5419 3 16C3 14.4581 3.58159 13.0521 4.53737 11.9893C4.69254 11.8168 4.82167 11.6212 4.91056 11.4069C4.99964 11.1921 5.04642 10.9628 5.05873 10.7306C5.13441 9.3033 5.71737 7.89786 6.80762 6.80761C7.89788 5.71735 9.30333 5.13439 10.7307 5.05872C10.9629 5.04641 11.1921 4.99963 11.4069 4.91055C11.6212 4.82167 11.8168 4.69255 11.9893 4.53739C13.0521 3.5816 14.4581 3 16 3C17.5419 3 18.9479 3.5816 20.0107 4.53739C20.1832 4.69255 20.3788 4.82167 20.5931 4.91055ZM9.70699 17.082C9.31699 16.692 9.31699 16.058 9.70699 15.668L10.043 15.332C10.433 14.942 11.067 14.942 11.457 15.332L14 17.875L20.543 11.332C20.933 10.942 21.567 10.942 21.957 11.332L22.293 11.668C22.683 12.058 22.683 12.692 22.293 13.082L14.707 20.668C14.317 21.058 13.683 21.058 13.293 20.668L9.70699 17.082Z"
                  ></path>
                </svg>
              </span>
              <div>
                <strong>Submit tax information</strong>
                <small>
                  <strong>You</strong> · Needed before contractor signs
                </small>
              </div>
              <div className="gift-stack">
                <span className="btn">Add tax info</span>
                <span className="gift-done">Done</span>
              </div>
            </div>
            <div className="gift-task">
              <span className="gift-stack">
                <span className="gift-number">4</span>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="gift-done"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M20.5931 4.91055C20.8079 4.99963 21.0371 5.04641 21.2693 5.05872C22.6967 5.13438 24.1021 5.71735 25.1924 6.80761C26.2827 7.89788 26.8656 9.30334 26.9413 10.7307C26.9536 10.9629 27.0004 11.1921 27.0895 11.4069C27.1783 11.6212 27.3075 11.8168 27.4626 11.9893C28.4184 13.0521 29 14.4581 29 16C29 17.5419 28.4184 18.9479 27.4626 20.0107C27.3075 20.1832 27.1783 20.3788 27.0895 20.5931C27.0004 20.8079 26.9536 21.0371 26.9413 21.2693C26.8656 22.6967 26.2827 24.1021 25.1924 25.1924C24.1021 26.2827 22.6967 26.8656 21.2693 26.9413C21.0371 26.9536 20.8079 27.0004 20.5931 27.0894C20.3788 27.1783 20.1832 27.3075 20.0107 27.4626C18.9479 28.4184 17.5419 29 16 29C14.4581 29 13.0521 28.4184 11.9893 27.4626C11.8168 27.3075 11.6212 27.1783 11.4069 27.0894C11.1921 27.0004 10.9629 26.9536 10.7307 26.9413C9.30333 26.8656 7.89788 26.2826 6.80762 25.1924C5.71737 24.1021 5.13441 22.6967 5.05873 21.2694C5.04642 21.0372 4.99964 20.8079 4.91056 20.5931C4.82167 20.3788 4.69254 20.1832 4.53737 20.0107C3.58159 18.9479 3 17.5419 3 16C3 14.4581 3.58159 13.0521 4.53737 11.9893C4.69254 11.8168 4.82167 11.6212 4.91056 11.4069C4.99964 11.1921 5.04642 10.9628 5.05873 10.7306C5.13441 9.3033 5.71737 7.89786 6.80762 6.80761C7.89788 5.71735 9.30333 5.13439 10.7307 5.05872C10.9629 5.04641 11.1921 4.99963 11.4069 4.91055C11.6212 4.82167 11.8168 4.69255 11.9893 4.53739C13.0521 3.5816 14.4581 3 16 3C17.5419 3 18.9479 3.5816 20.0107 4.53739C20.1832 4.69255 20.3788 4.82167 20.5931 4.91055ZM9.70699 17.082C9.31699 16.692 9.31699 16.058 9.70699 15.668L10.043 15.332C10.433 14.942 11.067 14.942 11.457 15.332L14 17.875L20.543 11.332C20.933 10.942 21.567 10.942 21.957 11.332L22.293 11.668C22.683 12.058 22.683 12.692 22.293 13.082L14.707 20.668C14.317 21.058 13.683 21.058 13.293 20.668L9.70699 17.082Z"
                  ></path>
                </svg>
              </span>
              <div>
                <strong>Contractor signs</strong>
                <small>
                  <strong>You</strong> · Makes the agreement official
                </small>
              </div>
              <div className="gift-stack">
                <span className="btn">Sign contract</span>
                <span className="gift-done">Done</span>
              </div>
            </div>
            <div className="gift-task">
              <span className="gift-stack">
                <span className="gift-number">•</span>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="gift-done"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M20.5931 4.91055C20.8079 4.99963 21.0371 5.04641 21.2693 5.05872C22.6967 5.13438 24.1021 5.71735 25.1924 6.80761C26.2827 7.89788 26.8656 9.30334 26.9413 10.7307C26.9536 10.9629 27.0004 11.1921 27.0895 11.4069C27.1783 11.6212 27.3075 11.8168 27.4626 11.9893C28.4184 13.0521 29 14.4581 29 16C29 17.5419 28.4184 18.9479 27.4626 20.0107C27.3075 20.1832 27.1783 20.3788 27.0895 20.5931C27.0004 20.8079 26.9536 21.0371 26.9413 21.2693C26.8656 22.6967 26.2827 24.1021 25.1924 25.1924C24.1021 26.2827 22.6967 26.8656 21.2693 26.9413C21.0371 26.9536 20.8079 27.0004 20.5931 27.0894C20.3788 27.1783 20.1832 27.3075 20.0107 27.4626C18.9479 28.4184 17.5419 29 16 29C14.4581 29 13.0521 28.4184 11.9893 27.4626C11.8168 27.3075 11.6212 27.1783 11.4069 27.0894C11.1921 27.0004 10.9629 26.9536 10.7307 26.9413C9.30333 26.8656 7.89788 26.2826 6.80762 25.1924C5.71737 24.1021 5.13441 22.6967 5.05873 21.2694C5.04642 21.0372 4.99964 20.8079 4.91056 20.5931C4.82167 20.3788 4.69254 20.1832 4.53737 20.0107C3.58159 18.9479 3 17.5419 3 16C3 14.4581 3.58159 13.0521 4.53737 11.9893C4.69254 11.8168 4.82167 11.6212 4.91056 11.4069C4.99964 11.1921 5.04642 10.9628 5.05873 10.7306C5.13441 9.3033 5.71737 7.89786 6.80762 6.80761C7.89788 5.71735 9.30333 5.13439 10.7307 5.05872C10.9629 5.04641 11.1921 4.99963 11.4069 4.91055C11.6212 4.82167 11.8168 4.69255 11.9893 4.53739C13.0521 3.5816 14.4581 3 16 3C17.5419 3 18.9479 3.5816 20.0107 4.53739C20.1832 4.69255 20.3788 4.82167 20.5931 4.91055ZM9.70699 17.082C9.31699 16.692 9.31699 16.058 9.70699 15.668L10.043 15.332C10.433 14.942 11.067 14.942 11.457 15.332L14 17.875L20.543 11.332C20.933 10.942 21.567 10.942 21.957 11.332L22.293 11.668C22.683 12.058 22.683 12.692 22.293 13.082L14.707 20.668C14.317 21.058 13.683 21.058 13.293 20.668L9.70699 17.082Z"
                  ></path>
                </svg>
              </span>
              <div>
                <strong>Add a payout method</strong>
                <small>
                  <strong>You</strong> · Can be done at any time
                </small>
              </div>
              <div className="gift-stack">
                <span className="btn">Add payout method</span>
                <span className="gift-done">Done</span>
              </div>
            </div>
          </div>
        </div>

        <div className="gift-web gift-invoice">
          <div className="card">
            <div className="gift-person">
              <strong>Winter issue cover</strong>
              <span className="badge">Submitted</span>
            </div>
            <p>from Maya Chen</p>
            <div className="gift-rows">
              <strong>Amount</strong> <span>$750.00</span>
              <strong>Period</strong> <span>Dec 1–14, 2026</span>
              <strong>Rate</strong> <span>$750.00 (fixed)</span>
              <strong>Submitted</strong> <span>just now</span>
            </div>
            <p>Cover illustration for Reboot’s winter issue.</p>
            <div className="gift-decision">
              <span className="btn bg-success">Approve</span>
              <span className="btn">Reject</span>
            </div>
          </div>
        </div>

        <div className="gift-web gift-payment">
          <div className="card">
            <div className="gift-person">
              <span>
                Payment to <strong>Maya Chen</strong> for $750.00
              </span>
              <span className="badge bg-success">Successful</span>
            </div>
            <div className="gift-rows">
              <span>Recipient</span> <span>Maya Chen</span>
              <span>Email</span> <span>maya@example.org</span>
              <span>Purpose</span> <span>Winter issue cover</span>
              <span>Amount</span> <span>$750.00</span>
              <span>Organization</span> <u>Reboot</u>
              <span>Contractor</span> <u>Maya Chen</u>
              <span>Status</span> <span>Successful</span>
              <span>Payout method</span>
              <span className="gift-bank">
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
                </svg>{" "}
                ACH transfer <span>— Account ••••6789</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <StoryControls steps={["Invite", "Setup", "Invoice", "Paid"]} />
    </div>
  );
}
