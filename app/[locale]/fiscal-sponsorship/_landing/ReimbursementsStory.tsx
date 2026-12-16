import { StoryControls } from "./StoryControls";
export function ReimbursementsStory() {
  return (
    <div className="gift-story">
      <span className="gift-description">
        Reboot invites Sam Rivera to submit trip expenses. Sam uploads a hotel receipt. The team
        approves the $128 report and HCB reimburses Sam by ACH after review.
      </span>
      <div className="gift-stage" aria-hidden="true">
        <div className="gift-mail">
          <img src="/fiscal-sponsorship/landing/story/icon.png" alt="" width="40" height="40" />

          <p>Hi Sam Rivera,</p>
          <p>
            The Reboot team has invited you to submit a reimbursement report for{" "}
            <em>Chicago trip</em>.
          </p>
          <p>
            <u>Open your reimbursement report</u> to learn more and begin submitting expenses. If
            you have any questions, please contact Reboot.
          </p>
          <p>
            Sincerely,
            <br />
            <br />
            The HCB Team
          </p>
          <p>
            <i>
              Reboot is fiscally sponsored by The Hack Foundation (d.b.a. HCB), a{" "}
              <span className="whitespace-nowrap">501(c)(3)</span> nonprofit (EIN: 81-2908499).
            </i>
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
        <div className="gift-web gift-report">
          <div className="gift-person">
            <span>Sam Rivera is requesting $128.00 for</span>
            <div className="gift-stack">
              <span className="badge gift-draft">Draft</span>
              <span className="badge gift-review">Review Requested</span>
              <span className="badge gift-pending">Processing</span>
            </div>
          </div>
          <div className="gift-heading">Chicago trip</div>
          <div className="card gift-expense">
            <div className="card__banner">
              <code>#1</code>
              Hotel in Chicago
              <div className="gift-stack">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="currentColor"
                  fillRule="evenodd"
                  strokeLinejoin="round"
                  strokeMiterlimit="1.414"
                  aria-label="checkmark"
                  clipRule="evenodd"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                  className="gift-draft"
                  aria-hidden="true"
                >
                  <g>
                    <path d="M16,8c2.476,0 4.074,0.209 5.138,0.572c0.414,0.141 0.886,0.076 1.195,-0.234l0.509,-0.508c0.222,-0.222 0.186,-0.593 -0.092,-0.739c-1.527,-0.801 -3.704,-1.091 -6.75,-1.091c-8,0 -10,2 -10,10c0,8 2,10 10,10c8,0 10,-2 10,-10c0,-0.346 -0.004,-0.68 -0.012,-1.004c-0.01,-0.431 -0.526,-0.629 -0.831,-0.324l-0.863,0.862c-0.188,0.189 -0.294,0.444 -0.291,0.711c0.02,2.029 0.074,4.85 -1.417,6.341c-0.864,0.864 -2.572,1.414 -6.586,1.414c-4.014,0 -5.722,-0.55 -6.586,-1.414c-0.864,-0.864 -1.414,-2.572 -1.414,-6.586c0,-4.014 0.55,-5.722 1.414,-6.586c0.864,-0.864 2.572,-1.414 6.586,-1.414Z"></path>
                    <path d="M10.707,14.293c-0.39,0.39 -0.39,1.024 0,1.414l4.586,4.586c0.39,0.39 1.024,0.39 1.414,0l11.586,-11.586c0.39,-0.39 0.39,-1.024 0,-1.414l-0.336,-0.336c-0.39,-0.39 -1.024,-0.39 -1.414,0l-10.543,10.543l-3.543,-3.543c-0.39,-0.39 -1.024,-0.39 -1.414,0l-0.336,0.336Z"></path>
                  </g>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="currentColor"
                  fillRule="evenodd"
                  strokeLinejoin="round"
                  strokeMiterlimit="1.414"
                  aria-label="private"
                  clipRule="evenodd"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                  className="gift-review"
                  aria-hidden="true"
                >
                  <g>
                    <path d="M19.196 6.238C18.44 6.041 17.479 5.999 16 6c-1.479-.001-2.44.041-3.195.238-.606.15-.826.343-.976.551-.208.291-.451.872-.613 2.111-.119.895-.178 1.972-.202 3.315C12.316 12.052 13.951 12 16 12s3.684.052 4.986.215c-.024-1.343-.083-2.42-.201-3.315-.162-1.239-.406-1.82-.614-2.111-.15-.208-.37-.401-.976-.551zm3.797 6.403C22.894 4.897 21.803 4 16.001 4s-6.893.897-6.992 8.641c-2.604.885-3.008 2.911-3.008 7.359 0 7 1 8 10 8s10-1 10-8c0-4.448-.404-6.474-3.008-7.359zm-5.992 8.092a2 2 0 1 0-2 0V22a1 1 0 0 0 2 0v-1.267z"></path>
                  </g>
                </svg>
              </div>
            </div>
            <div className="gift-fields">
              <div>
                Memo<div className="gift-input">Hotel in Chicago</div>
              </div>
              <div>
                Amount<div className="gift-input">$128.00</div>
              </div>
              <div className="gift-category">
                Category<div className="gift-input">Travel</div>
              </div>
              <div className="gift-context">
                Description<div className="gift-input">This was for...</div>
              </div>
            </div>
            <div className="gift-stack gift-upload">
              <div className="receipt-ticket">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M16 7C15.448 7 15 7.448 15 8V15H8C7.448 15 7 15.448 7 16C7 16.552 7.448 17 8 17H15V24C15 24.552 15.448 25 16 25C16.552 25 17 24.552 17 24V17H24C24.552 17 25 16.552 25 16C25 15.448 24.552 15 24 15H17V8C17 7.448 16.552 7 16 7Z"></path>
                </svg>

                <strong>Add a receipt</strong>
                <small>Click, or drop a file here</small>
                <small>Images or PDFs, up to 50 MB</small>
              </div>
              <img alt="" className="gift-file" src="/fiscal-sponsorship/landing/receipt.webp" />
            </div>
          </div>
          <div className="gift-stack gift-buttons">
            <span className="btn gift-submit gift-draft">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="send"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path d="M9,8l0,5.287l7.054,1.495c0.628,0.133 0.966,0.665 0.989,1.164c0,0.009 0.001,0.022 0.001,0.034c0,0.004 0,0.008 0,0.012c0,0.005 0,0.009 0,0.013c0,0.012 -0.001,0.025 -0.001,0.034c-0.023,0.498 -0.361,1.031 -0.989,1.164l-7.054,1.495l0,5.627c0.02,0.001 0.049,-0.002 0.09,-0.017c4.386,-1.524 15.41,-7.808 15.41,-8.308c0,-0.5 -11.075,-6.473 -15.41,-7.984c-0.041,-0.014 -0.07,-0.017 -0.09,-0.016Zm17.555,7.992l0,-0.011l0,-0.003c-0.011,-0.698 -0.39,-1.289 -0.925,-1.685c-3.631,-2.688 -11.512,-6.642 -15.882,-8.165c-0.624,-0.218 -1.3,-0.158 -1.843,0.185c-0.554,0.349 -0.905,0.958 -0.905,1.667l0,5.712c0,0.708 0.496,1.32 1.189,1.467l3.931,0.833l-3.931,0.834c-0.693,0.146 -1.189,0.758 -1.189,1.467l0,6.052c0,0.709 0.351,1.317 0.905,1.667c0.543,0.343 1.219,0.403 1.843,0.185c4.371,-1.527 12.29,-5.85 15.881,-8.505c0.536,-0.397 0.915,-0.987 0.925,-1.685l0,-0.003l0.001,-0.012Z"></path>
                </g>
              </svg>{" "}
              Submit &amp; request review
            </span>
            <span className="btn bg-success gift-approve gift-review">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="thumbsup"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path
                    fillRule="evenodd"
                    d="M7.11609 6.25327C7.30603 6.91034 7.75196 7.56741 8.73756 8.22448C7.67788 8.22448 6.74923 8.24963 5.9474 8.33187C2.58744 8.6765 1.45411 10.0237 2.23758 14.7245C3.02066 19.423 4.53964 19.2648 8.86905 18.8137C9.14666 18.7848 9.43631 18.7546 9.73758 18.7245C12.8823 18.41 14.7376 18.2245 14.7376 14.2245C14.7376 12.5811 14.6536 11.2445 14.3536 10.2245C14.2542 9.8866 14.1311 9.58344 13.9794 9.31537C13.6845 8.79387 13.2817 8.40512 12.7356 8.15169L13.5775 6.33754C14.3267 6.68523 14.9003 7.17426 15.3369 7.74823C15.5731 7.31245 15.9303 6.89419 16.4732 6.60115C17.1608 6.23008 17.8831 6.22448 18.2376 6.22448C18.5921 6.22448 19.3143 6.23008 20.0019 6.60115C20.8289 7.04747 21.2248 7.78428 21.4188 8.43103C21.5624 8.9347 21.6562 9.65668 21.6942 10.4126C21.7289 11.1359 21.7375 12.0698 21.7376 13.2245C21.7375 14.3791 21.7289 15.3131 21.6942 16.0364C21.6562 16.7923 21.5624 17.5143 21.4188 18.0179C21.2248 18.6647 20.8289 19.4015 20.0019 19.8478C19.3143 20.2189 18.5921 20.2245 18.2376 20.2245C17.8831 20.2245 17.1608 20.2189 16.4732 19.8478C15.9618 19.5718 15.6152 19.1846 15.3793 18.7764C15.1401 19.0456 14.8636 19.2903 14.5454 19.5077C13.2538 20.3905 11.5302 20.5588 10.1881 20.6898C10.1027 20.6981 10.0187 20.7063 9.93658 20.7146C9.65345 20.7428 9.37742 20.7715 9.10868 20.7994L9.10752 20.7996C8.20887 20.8929 7.39167 20.9778 6.66298 21.0115C5.71916 21.0538 4.67884 21.0247 3.71167 20.6554C1.45262 19.7929 0.687679 17.5907 0.264782 15.0533C-0.218098 12.156 -0.211308 9.44247 1.7682 7.76513C2.69259 6.98185 3.83361 6.62916 4.94181 6.44761C5.00189 6.43799 5.06274 6.42876 5.12437 6.41988C5.03077 5.97543 4.9896 5.55387 4.98756 5.22448C4.98756 2.89168 6.35162 1.49043 7.55798 0.609369C8.09816 0.21485 8.81247 -0.0717593 9.62532 0.0158339C10.4377 0.103374 11.0536 0.533314 11.4523 1.00362C12.1947 1.87944 12.3851 3.07465 12.2065 4.0758C12.1218 4.55031 12.1093 4.88402 12.212 5.17057C12.2859 5.37664 12.5205 5.84698 13.5775 6.33754L12.7356 8.15169C9.84489 6.81018 10.0423 4.8188 10.2376 3.72448C10.4328 2.63016 9.71331 1.51184 8.73756 2.22448C7.76181 2.93711 6.98756 3.81576 6.98756 5.22448C6.98756 5.56741 7.01696 5.91034 7.11609 6.25327ZM19.7376 13.2245C19.7376 17.8078 19.6126 18.2245 18.2376 18.2245C16.8626 18.2245 16.7376 17.8078 16.7376 13.2245C16.7376 8.64114 16.8626 8.22448 18.2376 8.22448C19.6126 8.22448 19.7376 8.64114 19.7376 13.2245Z"
                    clipRule="evenodd"
                    transform="translate(5.26244 5.77551)"
                  ></path>
                </g>
              </svg>{" "}
              Approve and reimburse
            </span>
            <span className="btn gift-pending">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="clock"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path
                    fillRule="evenodd"
                    d="M26 16c0 5.523-4.477 10-10 10S6 21.523 6 16 10.477 6 16 6s10 4.477 10 10zm2 0c0 6.627-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4s12 5.373 12 12z"
                    clipRule="evenodd"
                  ></path>
                  <path d="M15.64 17a1 1 0 0 1-1-1V9a1 1 0 0 1 2 0v7a1 1 0 0 1-1 1z"></path>
                  <path d="M21.702 19.502a1 1 0 0 1-1.366.366l-5.196-3a1 1 0 0 1 1-1.732l5.196 3a1 1 0 0 1 .366 1.366z"></path>
                </g>
              </svg>{" "}
              Pending HCB team review
            </span>
          </div>
        </div>
        <div className="gift-web gift-paid">
          <div className="gift-person">
            <span>Sam Rivera was reimbursed $128.00 for</span>
            <span className="badge bg-success">Reimbursed</span>
          </div>
          <div className="gift-heading">Chicago trip</div>
          <div className="statset">
            <div className="stat">
              <span className="stat__label">Amount requested</span>
              <span className="stat__value">128.00</span>
            </div>
            <div className="stat stat--plain">
              <span className="stat__label">Expenses approved</span>
              <span className="stat__value">1/1</span>
            </div>
            <div className="stat">
              <span className="stat__label">Amount approved</span>
              <span className="stat__value">128.00</span>
            </div>
          </div>
          <div className="gift-hint">The creator of this report has been reimbursed.</div>
          <div className="gift-question">Timeline</div>
          <div className="gift-timeline">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="thumbsup"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path
                    fillRule="evenodd"
                    d="M7.11609 6.25327C7.30603 6.91034 7.75196 7.56741 8.73756 8.22448C7.67788 8.22448 6.74923 8.24963 5.9474 8.33187C2.58744 8.6765 1.45411 10.0237 2.23758 14.7245C3.02066 19.423 4.53964 19.2648 8.86905 18.8137C9.14666 18.7848 9.43631 18.7546 9.73758 18.7245C12.8823 18.41 14.7376 18.2245 14.7376 14.2245C14.7376 12.5811 14.6536 11.2445 14.3536 10.2245C14.2542 9.8866 14.1311 9.58344 13.9794 9.31537C13.6845 8.79387 13.2817 8.40512 12.7356 8.15169L13.5775 6.33754C14.3267 6.68523 14.9003 7.17426 15.3369 7.74823C15.5731 7.31245 15.9303 6.89419 16.4732 6.60115C17.1608 6.23008 17.8831 6.22448 18.2376 6.22448C18.5921 6.22448 19.3143 6.23008 20.0019 6.60115C20.8289 7.04747 21.2248 7.78428 21.4188 8.43103C21.5624 8.9347 21.6562 9.65668 21.6942 10.4126C21.7289 11.1359 21.7375 12.0698 21.7376 13.2245C21.7375 14.3791 21.7289 15.3131 21.6942 16.0364C21.6562 16.7923 21.5624 17.5143 21.4188 18.0179C21.2248 18.6647 20.8289 19.4015 20.0019 19.8478C19.3143 20.2189 18.5921 20.2245 18.2376 20.2245C17.8831 20.2245 17.1608 20.2189 16.4732 19.8478C15.9618 19.5718 15.6152 19.1846 15.3793 18.7764C15.1401 19.0456 14.8636 19.2903 14.5454 19.5077C13.2538 20.3905 11.5302 20.5588 10.1881 20.6898C10.1027 20.6981 10.0187 20.7063 9.93658 20.7146C9.65345 20.7428 9.37742 20.7715 9.10868 20.7994L9.10752 20.7996C8.20887 20.8929 7.39167 20.9778 6.66298 21.0115C5.71916 21.0538 4.67884 21.0247 3.71167 20.6554C1.45262 19.7929 0.687679 17.5907 0.264782 15.0533C-0.218098 12.156 -0.211308 9.44247 1.7682 7.76513C2.69259 6.98185 3.83361 6.62916 4.94181 6.44761C5.00189 6.43799 5.06274 6.42876 5.12437 6.41988C5.03077 5.97543 4.9896 5.55387 4.98756 5.22448C4.98756 2.89168 6.35162 1.49043 7.55798 0.609369C8.09816 0.21485 8.81247 -0.0717593 9.62532 0.0158339C10.4377 0.103374 11.0536 0.533314 11.4523 1.00362C12.1947 1.87944 12.3851 3.07465 12.2065 4.0758C12.1218 4.55031 12.1093 4.88402 12.212 5.17057C12.2859 5.37664 12.5205 5.84698 13.5775 6.33754L12.7356 8.15169C9.84489 6.81018 10.0423 4.8188 10.2376 3.72448C10.4328 2.63016 9.71331 1.51184 8.73756 2.22448C7.76181 2.93711 6.98756 3.81576 6.98756 5.22448C6.98756 5.56741 7.01696 5.91034 7.11609 6.25327ZM19.7376 13.2245C19.7376 17.8078 19.6126 18.2245 18.2376 18.2245C16.8626 18.2245 16.7376 17.8078 16.7376 13.2245C16.7376 8.64114 16.8626 8.22448 18.2376 8.22448C19.6126 8.22448 19.7376 8.64114 19.7376 13.2245Z"
                    clipRule="evenodd"
                    transform="translate(5.26244 5.77551)"
                  ></path>
                </g>
              </svg>{" "}
              Alex L approved on behalf of Reboot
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
                aria-label="admin"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M21.437 17.023a1 1 0 0 1 .785.977v2.2H23a1 1 0 0 1 .907 1.42l-2.222 4.8a1 1 0 0 1-1.907-.42v-2.2H19a1 1 0 0 1-.907-1.42l2.222-4.8a1 1 0 0 1 1.122-.557zM19.834 16.977C20.714 16.173 21 14.873 21 13a5 5 0 0 0-10 0c0 1.873.286 3.173 1.165 3.977a8.029 8.029 0 0 0-3.6 4.062c-.162.408-.213.939.162 1.168.792.485 1.632-.457 2.105-1.257a5.997 5.997 0 0 1 5.48-2.942c1.132.058 2.373-.055 3.24-.784a8.75 8.75 0 0 0 .282-.247zM19 13c0 1.683-.271 2.241-.47 2.456-.162.176-.68.544-2.53.544-1.85 0-2.368-.368-2.53-.544C13.27 15.24 13 14.683 13 13a3 3 0 1 1 6 0z"
                  clipRule="evenodd"
                ></path>
              </svg>{" "}
              HCB approved this report on behalf of the HCB team
            </div>
            <div className="gift-payout">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M13 7C12.448 7 12 7.448 12 8V9.019C8.275 9.168 7 10.234 7 13C7 16 7.857 17 13 17C17 17 17 17.5 17 18.998V19.002C17 20.5 17 21 13 21C10.065 21 9.283 20.731 9.075 19.995C8.925 19.463 8.552 19 8 19C7.448 19 6.985 19.452 7.076 19.997C7.441 22.2 9.128 22.889 12 22.985V24C12 24.552 12.448 25 13 25C13.552 25 14 24.552 14 24V22.985C17.725 22.86 19 21.95 19 19C19 18.1873 18.9447 17.5293 18.778 17H20V16.9901H25.9208C25.1175 17.7887 24.4326 18.3616 23.3525 19.265L23.1077 19.4697C22.6834 19.8233 22.6262 20.4539 22.9797 20.8782C23.3333 21.3024 23.9638 21.3598 24.3881 21.0062L24.3893 21.0051C25.9979 19.988 26.9978 18.988 28.5893 17.0414C28.8075 16.7302 28.9979 16.3781 28.9979 15.9879C28.9979 15.5978 28.8075 15.2457 28.5893 14.9344C26.9979 12.988 25.9979 11.988 24.3885 10.9701C23.9217 10.6749 23.3332 10.6735 22.9797 11.0978C22.6261 11.522 22.6834 12.1526 23.1077 12.5062L23.2697 12.6413C24.4176 13.5985 25.1071 14.1734 25.9244 14.988L25.9244 14.9901H18.23C18.1821 14.9901 18.1349 14.9935 18.0888 15H13C9.606 15 9 15 9 13C9 11 9.75 11 13 11C16.0641 11 16.3256 11.4009 16.6824 11.9479C16.704 11.9811 16.726 12.0148 16.749 12.049C17.057 12.507 17.447 13 17.999 12.999C18.551 12.999 19.016 12.546 18.909 12.004C18.537 10.111 17.006 9.015 14 9.015V8C14 7.448 13.552 7 13 7Z"></path>
              </svg>
              HCB initiated a $128.00 ACH transfer to Sam Rivera
            </div>
          </div>
        </div>
      </div>
      <StoryControls steps={["Invite", "Upload", "Approve", "Paid"]} />
    </div>
  );
}
