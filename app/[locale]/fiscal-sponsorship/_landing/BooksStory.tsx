import { StoryControls } from "./StoryControls";
export function BooksStory() {
  return (
    <div className="gift-story">
      <span className="gift-description">
        Reboot enables Transparency Mode and adds a welcome message. A visitor opens the public
        ledger and searches for Print Shop to find the $32 purchase.
      </span>
      <div className="gift-stage" aria-hidden="true">
        <div className="gift-web gift-settings">
          <div className="gift-question">Transparency Mode</div>
          <div className="card">
            <div className="gift-switch-row">
              <strong>Make Reboot’s finances transparent</strong>
              <div className="gift-switch">
                <span></span>
                <i></i>
              </div>
            </div>
            <ul>
              <li>
                Unauthenticated users will be able to access a <strong>read-only</strong> version of
                your account.
              </li>
              <li>None of HCB’s pages will change for signed in team members.</li>
              <li>Every transaction’s memo, merchant name, and amount will be publicly visible.</li>
            </ul>
            <div className="gift-message">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="markdown"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path
                    d="M 12 0C 22.5 0 24 1 24 8C 24 15 22.5 16 12 16C 1.5 16 0 15 0 8C 0 1 1.5 0 12 0ZM 4 12L 6 12L 6 7.61032L 7.14252 9.5145L 8 10.9436L 8.85748 9.5145L 10 7.61032L 10 12L 12 12L 12 4L 9.83383 4L 8 7.05635L 6.16617 4L 4 4L 4 12ZM 17 12L 13.5 8L 16 8L 16 4L 18 4L 18 8L 20.5 8L 17 12Z"
                    transform="translate(4 8)"
                  ></path>
                </g>
              </svg>
              <strong>Message to show visitors</strong>
              <div className="gift-input">
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>Here’s how we fund Reboot.</span>
                </span>
              </div>
            </div>
            <span className="btn gift-update">Update</span>
          </div>
        </div>
        <div className="gift-web gift-books">
          <div className="gift-heading">
            Transactions{" "}
            <span className="btn bg-success">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM200-200q-17 0-28.5-11.5T160-240q0-17 11.5-28.5T200-280h40v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v28q10 2 19 4.5t17 7.5q14 8 21 22.5t0 29.5q-7 15-21.5 21.5t-29.5.5q-22-9-36-11.5t-30-2.5q-66 0-113 47t-47 113v280h320v-80q0-20 12.5-30t27.5-10q15 0 27.5 10t12.5 30v80h40q17 0 28.5 11.5T800-240q0 17-11.5 28.5T760-200H200Zm520-360h-80q-17 0-28.5-11.5T600-600q0-17 11.5-28.5T640-640h80v-80q0-17 11.5-28.5T760-760q17 0 28.5 11.5T800-720v80h80q17 0 28.5 11.5T920-600q0 17-11.5 28.5T880-560h-80v80q0 17-11.5 28.5T760-440q-17 0-28.5-11.5T720-480v-80Zm-240 60Z"></path>
              </svg>{" "}
              Subscribe
            </span>
            <span className="btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="support"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path
                    d="M 9 0.0236206C 9.62299 0.00744629 10.2887 0 11 0C 21.0833 0 22 1.5 22 8C 22 14.5 21.0833 16 11 16C 10.6595 16 10.3294 15.9982 10.0095 15.9947L 10.0082 15.9949C 10.0077 15.995 10.0071 15.9952 10.0067 15.9955L 5.55469 18.9636C 4.89014 19.4066 4 18.9302 4 18.1315L 4 15.4624C 4 15.4601 3.99835 15.4581 3.99609 15.4575C 1.01367 14.723 0.223999 13.1274 0.046051 10C 0.0114746 9.3927 0 8.72772 0 8C 0 1.95856 0.791901 0.236511 9 0.0236206ZM 2.47714 12.2372C 2.13568 11.5002 2 10.2927 2 8C 1.99951 6.41864 2.03903 5.33221 2.24951 4.4577C 2.41556 3.659 2.50861 3.43878 2.96548 3.12634C 3.3237 2.84076 3.99329 2.52826 5.34534 2.31049C 6.72906 2.08453 8.50272 2.00055 10.9492 2L 11 2C 13.4727 1.99945 15.2614 2.08295 16.6547 2.31049C 18.0067 2.52826 18.6763 2.84076 19.0345 3.12634C 19.4914 3.43878 19.5844 3.659 19.7505 4.4577C 19.961 5.33221 20.0005 6.41864 20 8C 20.0005 9.58136 19.961 10.6678 19.7505 11.5423C 19.5844 12.341 19.4914 12.5612 19.0345 12.8737C 18.6763 13.1592 18.0067 13.4717 16.6547 13.6895C 15.2614 13.9171 13.4727 14.0005 11 14C 10.6648 14 10.3458 13.9983 10.0316 13.9948C 9.73151 14.014 9.15842 14.1841 8.89725 14.3315L 6 16.263L 6 15.4624C 6 14.4967 5.32776 13.7258 4.47443 13.5156C 3.08609 13.1736 2.70114 12.7207 2.47714 12.2372ZM 10.9824 5.88C 12.2809 4.59998 13.5794 4.91998 14.2287 5.56C 16.8257 8.12 11.7788 11.5 10.9824 11.5C 10.1859 11.5 5.13913 8.12 7.73615 5.56C 8.38538 4.91998 9.6839 4.59998 10.9824 5.88Z"
                    transform="translate(5 7)"
                  ></path>
                </g>
              </svg>{" "}
              Donate
            </span>
          </div>
          <div className="statset">
            <div className="stat">
              <span className="stat__label">Account balance</span>
              <span className="stat__value">1,218.00</span>
            </div>
            <div className="stat stat--small">
              <span className="stat__label">Total revenue</span>
              <span className="stat__value">1,335.00</span>
            </div>
            <div className="stat stat--small">
              <span className="stat__label">Total expenses</span>
              <span className="stat__value">117.00</span>
            </div>
          </div>
          <div className="card public-message">Here’s how we fund Reboot.</div>
          <div className="gift-filter">
            <div className="gift-input">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="search"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path d="M14,9c-2.761,0 -5,2.239 -5,5c0,2.761 2.239,5 5,5c1.387,0 2.641,-0.564 3.548,-1.477c0.899,-0.905 1.452,-2.148 1.452,-3.523c0,-2.761 -2.239,-5 -5,-5Zm-7,5c0,-3.866 3.134,-7 7,-7c3.866,0 7,3.134 7,7c0,1.257 -0.332,2.436 -0.912,3.456c-0.244,0.431 -0.212,0.981 0.137,1.332l3.984,4.007c0.389,0.391 0.388,1.025 -0.004,1.414c-0.392,0.389 -1.025,0.388 -1.414,-0.004l-3.97,-3.992c-0.352,-0.354 -0.908,-0.387 -1.341,-0.138c-1.025,0.588 -2.214,0.925 -3.48,0.925c-3.866,0 -7,-3.134 -7,-7Z"></path>
                </g>
              </svg>
              <div className="gift-stack">
                <span className="gift-placeholder">Type / to search...</span>
                <i className="gift-focus"></i>
                <span className="gift-text">
                  <span>Print Shop</span>
                </span>
              </div>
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
                className="gift-clear"
                aria-hidden="true"
              >
                <g>
                  <path d="M11.121,9.707c-0.39,-0.391 -1.024,-0.391 -1.414,0c-0.391,0.39 -0.391,1.024 0,1.414l4.95,4.95l-4.95,4.95c-0.391,0.39 -0.391,1.023 0,1.414c0.39,0.39 1.024,0.39 1.414,0l4.95,-4.95l4.95,4.95c0.39,0.39 1.023,0.39 1.414,0c0.39,-0.391 0.39,-1.024 0,-1.414l-4.95,-4.95l4.95,-4.95c0.39,-0.39 0.39,-1.024 0,-1.414c-0.391,-0.391 -1.024,-0.391 -1.414,0l-4.95,4.95l-4.95,-4.95Z"></path>
                </g>
              </svg>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              fillRule="evenodd"
              strokeLinejoin="round"
              strokeMiterlimit="1.414"
              aria-label="download"
              clipRule="evenodd"
              preserveAspectRatio="xMidYMid meet"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <g>
                <path
                  fillRule="evenodd"
                  d="M17 7C19.4194 7 21.4374 8.71837 21.9002 11.0012C24.1171 10.9472 26 12.7809 26 15C26 17.2091 24.2091 19 22 19C21.4477 19 21 18.5523 21 18C21 17.4477 21.4477 17 22 17C23.1046 17 24 16.1046 24 15C24 13.8954 23.1046 13 22 13C21.7137 13 21.4301 13.0367 21.1499 13.0962C20.6068 13.2113 20 12.5551 20 12C20 10.3432 18.6569 9 17 9C15.2449 9 14.1626 10.151 13.7245 11.534C13.5099 12.2114 12.7936 12.6737 12.1486 12.3754C11.6937 12.1651 11.282 12 11 12C10.4477 12 10 12.4477 10 13C10.254 14.0159 9.48563 15 8.43845 15H8C7.44772 15 7 15.4477 7 16C7 16.5523 7.44772 17 8 17H10C10.5523 17 11 17.4477 11 18C11 18.5523 10.5523 19 10 19H8C6.34314 19 5 17.6569 5 16C5 14.3431 6.34314 13 8 13C8 11.3431 9.34314 10 11 10C11.4651 10 11.9055 10.1058 12.2983 10.2947C12.9955 8.37292 14.8374 7 17 7ZM19.7071 22.7071L16.7071 25.7071C16.3166 26.0976 15.6834 26.0976 15.2929 25.7071L12.2929 22.7071C11.9024 22.3166 11.9024 21.6834 12.2929 21.2929C12.6834 20.9024 13.3166 20.9024 13.7071 21.2929L15 22.5858V17C15 16.4477 15.4477 16 16 16C16.5523 16 17 16.4477 17 17V22.5858L18.2929 21.2929C18.6834 20.9024 19.3166 20.9024 19.7071 21.2929C20.0976 21.6834 20.0976 22.3166 19.7071 22.7071Z"
                  clipRule="evenodd"
                ></path>
              </g>
            </svg>
          </div>
          <div className="gift-table">
            <div>
              <span>Date</span>
              <span>Description</span> Amount
            </div>
            <div className="gift-match">
              <span>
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
                </svg>{" "}
                Dec 12
              </span>
              <span>Print Shop</span> -$32.00
            </div>
            <div className="gift-income">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="currentColor"
                  fillRule="evenodd"
                  strokeLinejoin="round"
                  strokeMiterlimit="1.414"
                  aria-label="support"
                  clipRule="evenodd"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <g>
                    <path
                      d="M 9 0.0236206C 9.62299 0.00744629 10.2887 0 11 0C 21.0833 0 22 1.5 22 8C 22 14.5 21.0833 16 11 16C 10.6595 16 10.3294 15.9982 10.0095 15.9947L 10.0082 15.9949C 10.0077 15.995 10.0071 15.9952 10.0067 15.9955L 5.55469 18.9636C 4.89014 19.4066 4 18.9302 4 18.1315L 4 15.4624C 4 15.4601 3.99835 15.4581 3.99609 15.4575C 1.01367 14.723 0.223999 13.1274 0.046051 10C 0.0114746 9.3927 0 8.72772 0 8C 0 1.95856 0.791901 0.236511 9 0.0236206ZM 2.47714 12.2372C 2.13568 11.5002 2 10.2927 2 8C 1.99951 6.41864 2.03903 5.33221 2.24951 4.4577C 2.41556 3.659 2.50861 3.43878 2.96548 3.12634C 3.3237 2.84076 3.99329 2.52826 5.34534 2.31049C 6.72906 2.08453 8.50272 2.00055 10.9492 2L 11 2C 13.4727 1.99945 15.2614 2.08295 16.6547 2.31049C 18.0067 2.52826 18.6763 2.84076 19.0345 3.12634C 19.4914 3.43878 19.5844 3.659 19.7505 4.4577C 19.961 5.33221 20.0005 6.41864 20 8C 20.0005 9.58136 19.961 10.6678 19.7505 11.5423C 19.5844 12.341 19.4914 12.5612 19.0345 12.8737C 18.6763 13.1592 18.0067 13.4717 16.6547 13.6895C 15.2614 13.9171 13.4727 14.0005 11 14C 10.6648 14 10.3458 13.9983 10.0316 13.9948C 9.73151 14.014 9.15842 14.1841 8.89725 14.3315L 6 16.263L 6 15.4624C 6 14.4967 5.32776 13.7258 4.47443 13.5156C 3.08609 13.1736 2.70114 12.7207 2.47714 12.2372ZM 10.9824 5.88C 12.2809 4.59998 13.5794 4.91998 14.2287 5.56C 16.8257 8.12 11.7788 11.5 10.9824 11.5C 10.1859 11.5 5.13913 8.12 7.73615 5.56C 8.38538 4.91998 9.6839 4.59998 10.9824 5.88Z"
                      transform="translate(5 7)"
                    ></path>
                  </g>
                </svg>{" "}
                Dec 10
              </span>
              <span>Donation from Alex Example</span> $50.00
            </div>
            <div>
              <span>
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
                </svg>{" "}
                Dec 9
              </span>
              <span>Workshop supplies</span> -$30.00
            </div>
            <div className="gift-income">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="currentColor"
                  fillRule="evenodd"
                  strokeLinejoin="round"
                  strokeMiterlimit="1.414"
                  aria-label="support"
                  clipRule="evenodd"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <g>
                    <path
                      d="M 9 0.0236206C 9.62299 0.00744629 10.2887 0 11 0C 21.0833 0 22 1.5 22 8C 22 14.5 21.0833 16 11 16C 10.6595 16 10.3294 15.9982 10.0095 15.9947L 10.0082 15.9949C 10.0077 15.995 10.0071 15.9952 10.0067 15.9955L 5.55469 18.9636C 4.89014 19.4066 4 18.9302 4 18.1315L 4 15.4624C 4 15.4601 3.99835 15.4581 3.99609 15.4575C 1.01367 14.723 0.223999 13.1274 0.046051 10C 0.0114746 9.3927 0 8.72772 0 8C 0 1.95856 0.791901 0.236511 9 0.0236206ZM 2.47714 12.2372C 2.13568 11.5002 2 10.2927 2 8C 1.99951 6.41864 2.03903 5.33221 2.24951 4.4577C 2.41556 3.659 2.50861 3.43878 2.96548 3.12634C 3.3237 2.84076 3.99329 2.52826 5.34534 2.31049C 6.72906 2.08453 8.50272 2.00055 10.9492 2L 11 2C 13.4727 1.99945 15.2614 2.08295 16.6547 2.31049C 18.0067 2.52826 18.6763 2.84076 19.0345 3.12634C 19.4914 3.43878 19.5844 3.659 19.7505 4.4577C 19.961 5.33221 20.0005 6.41864 20 8C 20.0005 9.58136 19.961 10.6678 19.7505 11.5423C 19.5844 12.341 19.4914 12.5612 19.0345 12.8737C 18.6763 13.1592 18.0067 13.4717 16.6547 13.6895C 15.2614 13.9171 13.4727 14.0005 11 14C 10.6648 14 10.3458 13.9983 10.0316 13.9948C 9.73151 14.014 9.15842 14.1841 8.89725 14.3315L 6 16.263L 6 15.4624C 6 14.4967 5.32776 13.7258 4.47443 13.5156C 3.08609 13.1736 2.70114 12.7207 2.47714 12.2372ZM 10.9824 5.88C 12.2809 4.59998 13.5794 4.91998 14.2287 5.56C 16.8257 8.12 11.7788 11.5 10.9824 11.5C 10.1859 11.5 5.13913 8.12 7.73615 5.56C 8.38538 4.91998 9.6839 4.59998 10.9824 5.88Z"
                      transform="translate(5 7)"
                    ></path>
                  </g>
                </svg>{" "}
                Dec 8
              </span>
              <span>Anonymous donation</span> $150.00
            </div>
            <div>
              <span>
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
                </svg>{" "}
                Dec 1
              </span>
              <span>Venue rental</span> -$55.00
            </div>
          </div>
        </div>
      </div>
      <StoryControls steps={["Publish", "Books", "Search"]} />
    </div>
  );
}
