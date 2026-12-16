import styled from '@emotion/styled'

const Wrap = styled.div`
  @font-face {
    font-family: 'Zarathustra';
    src: url('/amas/zarathustra-kerned.ttf') format('truetype');
    font-weight: 400;
    font-display: swap;
  }
  & {
    --bg: #1f181f;
    --bg-2: #2a2029;
    --bg-3: #352832;
    --cream: #fff6eb;
    --muted: #b9a9ad;
    --line: rgba(255, 246, 235, 0.14);
    --red: #ec3750;
    --red-soft: #ff5c72;
    --grad: linear-gradient(
      90deg,
      #5b8dff 0%,
      #a45cf2 34%,
      #ec3750 68%,
      #ff8c37 100%
    );
    --sans:
      'Phantom Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    --serif:
      'Zarathustra', 'Cormorant Garamond', 'Iowan Old Style', Georgia, serif;
    --wrap: 1180px;
  }
  * {
    box-sizing: border-box;
  }
  & {
    margin: 0;
    background: var(--bg);
    color: var(--cream);
    font-family: var(--sans);
    font-size: 18px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }
  img {
    max-width: 100%;
    display: block;
  }
  a {
    color: inherit;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  button,
  input,
  textarea {
    font: inherit;
    color: inherit;
  }
  & :focus-visible {
    outline: 3px solid var(--red-soft);
    outline-offset: 3px;
    border-radius: 6px;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 13px 24px;
    border-radius: 99px;
    border: 0;
    cursor: pointer;
    font-weight: 700;
    font-size: 17px;
    text-decoration: none;
    white-space: nowrap;
    transition:
      transform 0.14s ease,
      box-shadow 0.14s ease,
      background 0.14s ease;
  }
  .btn:hover {
    transform: translateY(-2px) rotate(-1deg);
  }
  .btn:active {
    transform: translateY(2px);
  }
  .btn-cream {
    background: var(--cream);
    color: var(--bg);
  }
  .btn-red {
    background: var(--red);
    color: #fff;
    box-shadow: 0 4px 0 #a8203a;
  }
  .btn-red:hover {
    box-shadow: 0 6px 0 #a8203a;
  }
  .btn-red:active {
    box-shadow: 0 1px 0 #a8203a;
  }
  .btn-cream {
    box-shadow: 0 4px 0 #c9b9a6;
  }
  .btn-cream:hover {
    box-shadow: 0 6px 0 #c9b9a6;
  }
  .btn-cream:active {
    box-shadow: 0 1px 0 #c9b9a6;
  }
  .btn-ghost {
    background: rgba(255, 246, 235, 0.08);
    color: var(--cream);
    box-shadow: inset 0 0 0 1.5px var(--line);
  }
  .btn-ghost:hover {
    background: rgba(255, 246, 235, 0.14);
  }
  .btn-small {
    padding: 9px 16px;
    font-size: 15px;
  }
  .hero {
    position: relative;
    min-height: min(100vh, 1020px);
    min-height: min(100svh, 1020px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 104px 0 64px;
    overflow: hidden;
  }
  .hero::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 46%;
    background: none;
    pointer-events: none;
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: 660px;
    background: url(/amas/background.webp) center top / max(1500px, 100%) auto
      no-repeat;
    opacity: 0.26;
    pointer-events: none;
    -webkit-mask-image: linear-gradient(#000 50%, transparent);
    mask-image: linear-gradient(#000 50%, transparent);
  }
  .lineup {
    position: relative;
    z-index: 3;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    padding: 16px 0 60px;
    --s: 1;
  }
  .star {
    position: relative;
    flex: none;
    width: calc(var(--w) * var(--s));
    margin: 0 calc(-3px * var(--s));
    padding: 8px 8px 0;
    border: 0;
    border-radius: 5px;
    background: var(--cream);
    color: #2a2029;
    text-align: center;
    cursor: pointer;
    font: inherit;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
    transform: translateY(calc(var(--y) * var(--s))) rotate(var(--r));
    z-index: var(--z);
    transition:
      transform 0.28s cubic-bezier(0.2, 1.4, 0.4, 1),
      box-shadow 0.28s ease;
    opacity: 0;
    animation: amas-deal 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    animation-delay: var(--d);
  }
  @keyframes amas-deal {
    from {
      opacity: 0;
      transform: translateY(120px) rotate(0deg) scale(0.7);
    }
    to {
      opacity: 1;
      transform: translateY(calc(var(--y) * var(--s))) rotate(var(--r));
    }
  }
  .star:hover,
  .star:focus-visible {
    transform: translateY(calc(var(--y) * var(--s) - 16px)) rotate(0deg)
      scale(1.07);
    z-index: 9;
    box-shadow:
      0 14px 28px rgba(0, 0, 0, 0.5),
      0 0 0 3px var(--red);
    outline: 0;
  }
  .star::before {
    content: '';
    position: absolute;
    left: 50%;
    top: -11px;
    width: 34%;
    height: 20px;
    margin-left: -17%;
    background: rgba(255, 233, 170, 0.78);
    transform: rotate(var(--t, -3deg));
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }
  .star:nth-child(even)::before {
    --t: 4deg;
    left: 44%;
  }
  .star .ph {
    aspect-ratio: 1;
    border-radius: 2px;
  }
  .star-name {
    display: block;
    margin-top: 9px;
    font-family: var(--serif);
    font-size: calc(var(--f) * var(--s));
    line-height: 1.05;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .star-tag {
    display: block;
    padding: 4px 2px 11px;
    font-size: 12px;
    line-height: 1.2;
    opacity: 0.7;
    text-wrap: balance;
  }
  .star:nth-child(1) {
    --f: 17px;
    --r: -15deg;
    --y: 78px;
    --w: 150px;
    --z: 1;
    --d: 0.42s;
  }
  .star:nth-child(2) {
    --f: 19px;
    --r: -10deg;
    --y: 40px;
    --w: 170px;
    --z: 2;
    --d: 0.28s;
  }
  .star:nth-child(3) {
    --f: 21px;
    --r: -5deg;
    --y: 14px;
    --w: 190px;
    --z: 3;
    --d: 0.14s;
  }
  .star:nth-child(4) {
    --f: 28px;
    --r: 1deg;
    --y: 0px;
    --w: 226px;
    --z: 4;
    --d: 0s;
  }
  .star:nth-child(5) {
    --f: 21px;
    --r: 6deg;
    --y: 14px;
    --w: 190px;
    --z: 3;
    --d: 0.14s;
  }
  .star:nth-child(6) {
    --f: 19px;
    --r: 10deg;
    --y: 40px;
    --w: 170px;
    --z: 2;
    --d: 0.28s;
  }
  .star:nth-child(7) {
    --f: 17px;
    --r: 15deg;
    --y: 78px;
    --w: 150px;
    --z: 1;
    --d: 0.42s;
  }
  .hero-inner {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 1240px;
    padding: 0 24px;
    text-align: center;
  }
  .onair {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
    padding: 8px 16px 8px 12px;
    border-radius: 99px;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--red-soft);
    background: #2c1a22;
    box-shadow: inset 0 0 0 1.5px rgba(236, 55, 80, 0.55);
  }
  .onair-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--red);
    animation: amas-blink 1.6s ease-in-out infinite;
  }
  @keyframes amas-blink {
    50% {
      opacity: 0.25;
    }
  }
  .hero-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(54px, 8vw, 124px);
    line-height: 0.92;
    letter-spacing: -0.02em;
  }
  .hero-title em {
    font-style: normal;
    color: var(--red);
    text-decoration: underline wavy var(--cream);
    text-decoration-thickness: 0.035em;
    text-underline-offset: 0.1em;
    text-decoration-skip-ink: none;
  }
  @media (min-width: 901px) {
    .hero-title {
      white-space: nowrap;
    }
  }
  .roll {
    margin-top: 20px;
    font-size: clamp(17px, 1.9vw, 21px);
    color: var(--muted);
    min-height: 1.5em;
  }
  .roll b {
    color: var(--cream);
    display: inline-block;
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;
  }
  .roll span {
    transition: opacity 0.3s ease;
  }
  .roll.swap b {
    opacity: 0;
    transform: translateY(8px);
  }
  .roll.swap span {
    opacity: 0;
  }
  .hero-blurb {
    margin: 14px auto 0;
    max-width: 580px;
    font-size: clamp(18px, 2vw, 22px);
    color: #e6d9d6;
  }
  .hero-actions {
    margin-top: 32px;
    display: flex;
    gap: 14px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .stats {
    margin: 44px 0 0;
    display: flex;
    justify-content: center;
    gap: clamp(22px, 5vw, 60px);
    flex-wrap: wrap;
  }
  .stats div {
    text-align: center;
  }
  .stats dt {
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .stats dd {
    margin: 0;
    font-family: var(--serif);
    font-size: clamp(40px, 5.4vw, 64px);
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .polaroid {
    background: var(--cream);
    padding: 7px 7px 26px;
    border-radius: 4px;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.5);
    transform: rotate(var(--r, 0deg));
  }
  .polaroid .ph {
    aspect-ratio: 1;
  }
  .ph {
    position: relative;
    background: var(--bg-3);
    overflow: hidden;
  }
  .ph img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .ph .initials {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-family: var(--serif);
    font-size: 2.6em;
    color: var(--cream);
  }
  .ticker {
    padding: 34px 0;
    border-block: 1px solid var(--line);
    background: var(--bg-2);
    overflow: hidden;
  }
  .ticker-row {
    display: flex;
    width: max-content;
    gap: 0;
    animation: amas-slide 70s linear infinite;
  }
  .ticker-row-back {
    animation-direction: reverse;
    animation-duration: 84s;
    margin-top: 6px;
  }
  .ticker:hover .ticker-row {
    animation-play-state: paused;
  }
  .ticker-row span {
    font-family: var(--serif);
    font-size: clamp(34px, 5vw, 64px);
    line-height: 1.15;
    padding: 0 22px;
    white-space: nowrap;
  }
  .ticker-row span::after {
    content: '✦';
    margin-left: 44px;
    font-size: 0.45em;
    color: var(--red);
    vertical-align: middle;
  }
  .ticker-row-back span {
    color: transparent;
    -webkit-text-stroke: 1.2px rgba(255, 246, 235, 0.55);
  }
  @keyframes amas-slide {
    to {
      transform: translateX(-50%);
    }
  }
  .next {
    max-width: var(--wrap);
    margin: 0 auto;
    padding: 70px 24px 0;
  }
  .next-card {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 28px;
    align-items: center;
    padding: 28px 32px;
    border-radius: 26px;
    background: linear-gradient(120deg, #3a1c27, var(--bg-2) 70%);
    box-shadow: inset 0 0 0 1.5px rgba(236, 55, 80, 0.4);
  }
  button.next-card {
    border: 0;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    width: 100%;
  }
  .next-card .polaroid {
    width: 132px;
    --r: -5deg;
  }
  .next-label {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--red-soft);
  }
  .next-card h2 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(34px, 4.4vw, 54px);
    line-height: 1;
    margin: 6px 0 8px;
  }
  .next-card p {
    color: var(--muted);
  }
  .countdown {
    display: flex;
    gap: 10px;
  }
  .countdown div {
    min-width: 68px;
    padding: 12px 8px;
    border-radius: 14px;
    background: rgba(0, 0, 0, 0.32);
    text-align: center;
  }
  .countdown b {
    display: block;
    font-family: var(--serif);
    font-weight: 400;
    font-size: 36px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .countdown small {
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .next-quiet {
    text-align: center;
    padding: 34px 24px;
    border-radius: 26px;
    border: 1.5px dashed var(--line);
  }
  .next-quiet h2 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(30px, 4vw, 44px);
  }
  .next-quiet p {
    color: var(--muted);
    margin: 8px 0 18px;
  }
  .section {
    max-width: var(--wrap);
    margin: 0 auto;
    padding: 110px 24px 0;
  }
  .section-head {
    max-width: 720px;
    margin-bottom: 44px;
  }
  .eyebrow {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--red-soft);
    margin-bottom: 10px;
  }
  .section h2 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(44px, 6.4vw, 84px);
    line-height: 0.98;
    letter-spacing: -0.015em;
  }
  .section-sub {
    margin-top: 16px;
    color: var(--muted);
    font-size: 20px;
  }
  .wall {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
    gap: 34px 26px;
  }
  .wall-item {
    all: unset;
    cursor: pointer;
    display: block;
    transition: transform 0.22s cubic-bezier(0.2, 1.4, 0.4, 1);
    transform: rotate(var(--r));
  }
  .wall-item:nth-child(4n + 1) {
    --r: -3deg;
  }
  .wall-item:nth-child(4n + 2) {
    --r: 2.4deg;
  }
  .wall-item:nth-child(4n + 3) {
    --r: -1.6deg;
  }
  .wall-item:nth-child(4n + 4) {
    --r: 3.2deg;
  }
  .wall-item:hover,
  .wall-item:focus-visible {
    transform: rotate(0deg) scale(1.07) translateY(-6px);
    z-index: 2;
  }
  .wall-item .polaroid {
    transform: none;
    padding: 9px 9px 12px;
    color: var(--bg);
  }
  .wall-item .cap {
    padding-top: 10px;
  }
  .wall-item .cap b {
    display: block;
    font-size: 17px;
    line-height: 1.15;
  }
  .wall-item .cap span {
    display: block;
    margin-top: 3px;
    font-size: 13px;
    line-height: 1.25;
    color: #6b5a5f;
  }
  .tape-badge {
    position: absolute;
    left: 8px;
    bottom: 8px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 9px;
    border-radius: 99px;
    background: rgba(0, 0, 0, 0.72);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .tape-badge::before {
    content: '';
    width: 0;
    height: 0;
    border-left: 7px solid var(--red-soft);
    border-block: 4.5px solid transparent;
  }
  .steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 14px;
  }
  .steps li {
    position: relative;
    padding: 24px 20px 24px;
    border-radius: 24px;
    background: var(--bg-2);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .steps li:nth-child(odd) {
    transform: rotate(-0.7deg);
  }
  .steps li:nth-child(even) {
    transform: translateY(16px) rotate(0.6deg);
  }
  .step-n {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--red);
    font-family: var(--serif);
    font-size: 28px;
    margin-bottom: 18px;
  }
  .steps h3 {
    font-size: 20px;
    line-height: 1.15;
    margin-bottom: 8px;
  }
  .steps p {
    color: var(--muted);
    font-size: 15px;
  }
  .section-sub b {
    color: var(--cream);
  }
  .steps p span {
    color: var(--cream);
  }
  .kit {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 22px;
    margin-top: 56px;
  }
  .kit-form,
  .kit-out {
    padding: 28px;
    border-radius: 24px;
    background: var(--bg-2);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .kit-form {
    display: grid;
    gap: 14px;
    align-content: start;
  }
  .kit-form h3 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: 36px;
    line-height: 1;
  }
  .kit-sub {
    color: var(--muted);
    font-size: 16px;
    margin-bottom: 4px;
  }
  .kit-form label {
    display: grid;
    gap: 7px;
    font-weight: 700;
    font-size: 14px;
  }
  .kit-form input {
    padding: 12px 15px;
    border-radius: 13px;
    border: 0;
    background: rgba(0, 0, 0, 0.28);
    box-shadow: inset 0 0 0 1.5px var(--line);
    outline: 0;
    font-weight: 400;
    font-size: 16px;
    min-width: 0;
    width: 100%;
  }
  .kit-form input:focus {
    box-shadow: inset 0 0 0 2px var(--red-soft);
  }
  .kit-row {
    display: grid;
    grid-template-columns: 1fr 90px;
    gap: 12px;
  }
  .kit-out {
    display: flex;
    flex-direction: column;
    gap: 16px;
    background: var(--cream);
    color: #2a2029;
    transform: rotate(0.5deg);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
  }
  .kit-out pre {
    margin: 0;
    flex: 1;
    white-space: pre-wrap;
    font-family: var(--sans);
    font-size: 15.5px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
  .kit-out mark {
    background: #ffd9df;
    color: inherit;
    border-radius: 4px;
    padding: 0 3px;
  }
  .kit-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .kit-out .btn-cream {
    background: var(--red);
    color: #fff;
  }
  .kit-out .btn-ghost {
    background: rgba(42, 32, 41, 0.08);
    color: #2a2029;
    box-shadow: inset 0 0 0 1.5px rgba(42, 32, 41, 0.2);
  }
  .going {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 14px;
    font-weight: 700;
    color: var(--cream);
  }
  .going::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #5ee0a0;
  }
  .next-wrap {
    display: grid;
    gap: 14px;
  }
  .next-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    padding: 0 6px;
  }
  .numbers {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 22px;
  }
  .chart-card {
    padding: 28px;
    border-radius: 24px;
    background: var(--bg-2);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .chart-card h3 {
    font-size: 15px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 700;
  }
  .chart-card {
    display: flex;
    flex-direction: column;
  }
  .chart {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    flex: 1;
    min-height: 250px;
    margin-top: 22px;
  }
  .bar {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    height: 100%;
    gap: 8px;
  }
  .bar i {
    display: block;
    width: 100%;
    height: 4px;
    border-radius: 10px 10px 4px 4px;
    background: linear-gradient(180deg, var(--red-soft), #9c2a4a);
    transition: height 0.9s cubic-bezier(0.2, 1, 0.3, 1);
  }
  .bar b {
    font-family: var(--serif);
    font-weight: 400;
    font-size: 24px;
    line-height: 1;
  }
  .bar small {
    font-size: 13px;
    color: var(--muted);
  }
  .facts {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 14px;
    align-content: start;
  }
  .facts li {
    padding: 20px 24px;
    border-radius: 20px;
    background: var(--bg-2);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .facts small {
    display: block;
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 700;
  }
  .facts b {
    display: block;
    margin-top: 4px;
    font-family: var(--serif);
    font-weight: 400;
    font-size: 30px;
    line-height: 1.1;
  }
  .facts span {
    color: var(--muted);
    font-size: 15px;
  }
  .tools {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }
  .search {
    flex: 1 1 260px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 18px;
    height: 50px;
    border-radius: 99px;
    background: var(--bg-2);
    box-shadow: inset 0 0 0 1.5px var(--line);
    color: var(--muted);
  }
  .search:focus-within {
    box-shadow: inset 0 0 0 2px var(--red-soft);
  }
  .search input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: 0;
    color: var(--cream);
    font-size: 17px;
  }
  .search input::placeholder {
    color: var(--muted);
  }
  .chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .chip {
    padding: 9px 15px;
    border-radius: 99px;
    border: 0;
    cursor: pointer;
    background: rgba(255, 246, 235, 0.07);
    font-size: 15px;
    font-weight: 700;
    color: var(--cream);
  }
  .chip:hover {
    background: rgba(255, 246, 235, 0.14);
  }
  .chip[aria-pressed='true'] {
    background: var(--cream);
    color: var(--bg);
  }
  .toggle {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    padding: 9px 4px;
  }
  .toggle input {
    appearance: none;
    width: 40px;
    height: 24px;
    border-radius: 99px;
    background: rgba(255, 246, 235, 0.18);
    position: relative;
    cursor: pointer;
    transition: background 0.15s;
    margin: 0;
  }
  .toggle input::after {
    content: '';
    position: absolute;
    left: 3px;
    top: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--cream);
    transition: transform 0.15s;
  }
  .toggle input:checked {
    background: var(--red);
  }
  .toggle input:checked::after {
    transform: translateX(16px);
  }
  .count {
    margin: 20px 0 16px;
    color: var(--muted);
    font-size: 15px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
    gap: 12px;
  }
  .row {
    all: unset;
    box-sizing: border-box;
    cursor: pointer;
    display: grid;
    grid-template-columns: 76px 1fr auto;
    gap: 16px;
    align-items: center;
    padding: 12px 18px 12px 12px;
    border-radius: 18px;
    background: var(--bg-2);
    box-shadow: inset 0 0 0 1px var(--line);
    transition:
      transform 0.14s ease,
      background 0.14s ease;
  }
  .row:hover,
  .row:focus-visible {
    background: var(--bg-3);
    transform: translateY(-2px);
  }
  .row .ph {
    width: 76px;
    height: 76px;
    border-radius: 12px;
    font-size: 13px;
  }
  .row-name {
    font-weight: 700;
    font-size: 19px;
    line-height: 1.15;
  }
  .row-tag {
    font-size: 14px;
    color: #d9cbc9;
    margin-top: 2px;
  }
  .row-meta {
    font-size: 13px;
    color: var(--muted);
    margin-top: 4px;
  }
  .row-play {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--red);
  }
  .row-play::before {
    content: '';
    border-left: 11px solid #fff;
    border-block: 7px solid transparent;
    margin-left: 3px;
  }
  .empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 50px 20px;
    color: var(--muted);
    border: 1.5px dashed var(--line);
    border-radius: 20px;
  }
  .sheet {
    width: min(940px, calc(100vw - 28px));
    max-height: calc(100vh - 28px);
    max-height: calc(100dvh - 28px);
    padding: 0;
    border: 0;
    border-radius: 28px;
    background: var(--bg-2);
    color: var(--cream);
    box-shadow:
      0 40px 120px rgba(0, 0, 0, 0.7),
      inset 0 0 0 1px var(--line);
    overflow: auto;
  }
  .sheet::backdrop {
    background: rgba(12, 8, 12, 0.74);
    backdrop-filter: blur(6px);
  }
  .sheet[open] {
    animation: amas-pop 0.28s cubic-bezier(0.2, 1.2, 0.4, 1);
  }
  @keyframes amas-pop {
    from {
      opacity: 0;
      transform: translateY(24px) scale(0.96);
    }
  }
  .sheet-close {
    position: sticky;
    top: 14px;
    float: right;
    margin: 14px 14px 0 0;
    z-index: 3;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 0;
    cursor: pointer;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.5);
    color: var(--cream);
  }
  .sheet-close:hover {
    background: var(--red);
  }
  .sheet-body {
    padding: 34px;
  }
  .sheet-top {
    display: grid;
    grid-template-columns: 170px 1fr;
    gap: 28px;
    align-items: center;
  }
  .sheet-top .polaroid {
    --r: -4deg;
  }
  .sheet-date {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--red-soft);
  }
  .sheet h2 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(38px, 5vw, 62px);
    line-height: 0.98;
    margin: 8px 0 10px;
  }
  .sheet-tag {
    font-size: 20px;
    color: #e6d9d6;
  }
  .sheet-host {
    margin-top: 10px;
    font-size: 15px;
    color: var(--muted);
  }
  .player {
    position: relative;
    margin-top: 30px;
    aspect-ratio: 16 / 9;
    border-radius: 18px;
    overflow: hidden;
    background: #000;
  }
  .player iframe,
  .player img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    object-fit: cover;
  }
  .player button {
    all: unset;
    cursor: pointer;
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.25);
  }
  .player button span {
    width: 84px;
    height: 84px;
    border-radius: 50%;
    background: var(--red);
    display: grid;
    place-items: center;
    box-shadow: 0 10px 40px rgba(236, 55, 80, 0.6);
    transition: transform 0.15s;
  }
  .player button span::before {
    content: '';
    border-left: 26px solid #fff;
    border-block: 16px solid transparent;
    margin-left: 7px;
  }
  .player button:hover span {
    transform: scale(1.1);
  }
  .no-tape {
    margin-top: 26px;
    padding: 16px 20px;
    border-radius: 16px;
    border: 1.5px dashed var(--line);
    color: var(--muted);
    font-size: 16px;
  }
  .prose {
    margin-top: 28px;
    display: grid;
    gap: 14px;
    color: #e6d9d6;
    font-size: 17px;
    overflow-wrap: anywhere;
  }
  .prose a {
    color: var(--red-soft);
  }
  .sheet-actions {
    margin-top: 26px;
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
  @media (max-width: 1180px) {
    .steps {
      grid-template-columns: repeat(3, 1fr);
    }
    .lineup {
      --s: 0.84;
    }
  }
  @media (max-width: 900px) {
    body {
      font-size: 17px;
    }
    .hero {
      padding-top: 84px;
      justify-content: flex-start;
    }
    .lineup {
      --s: 0.62;
      padding-bottom: 44px;
    }
    .star {
      padding: 5px 5px 0;
    }
    .star:nth-child(1),
    .star:nth-child(7) {
      display: none;
    }
    .star {
      margin: 0 -14px;
    }
    .star-tag {
      display: none;
    }
    .star-name {
      display: none;
    }
    .star .ph {
      margin-bottom: 16px;
    }
    .star:nth-child(4) .star-name {
      display: block;
      --f: 34px;
      margin: -8px 0 0;
      padding-bottom: 9px;
    }
    .steps,
    .numbers,
    .kit {
      grid-template-columns: 1fr;
    }
    .kit-out {
      transform: none;
    }
    .stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px 10px;
    }
    .steps li {
      transform: none !important;
    }
    .next-card {
      grid-template-columns: 1fr;
      text-align: center;
      justify-items: center;
    }
    .section {
      padding-top: 84px;
    }
    .sheet-top {
      grid-template-columns: 1fr;
    }
    .sheet-top .polaroid {
      width: 150px;
    }
    .sheet-body {
      padding: 22px;
    }
  }
  @media (max-width: 520px) {
    .lineup {
      --s: 0.5;
    }
    .grid {
      grid-template-columns: 1fr;
    }
    .wall {
      grid-template-columns: repeat(2, 1fr);
      gap: 24px 16px;
    }
    .chart {
      gap: 6px;
      height: 200px;
    }
    .countdown div {
      min-width: 58px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .star {
      animation: none;
      opacity: 1;
    }
    *,
    *::before,
    *::after {
      animation-duration: 0.001s !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001s !important;
    }
    .ticker-row {
      animation: none;
    }
  }
  .section-head {
    position: relative;
  }
  .sticker {
    position: absolute;
    right: -40%;
    top: -10px;
    width: 150px;
    height: auto;
    transform: rotate(var(--r, 8deg));
    filter: drop-shadow(0 4px 0 rgba(0, 0, 0, 0.35));
    transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .sticker:hover {
    transform: rotate(0deg) scale(1.08);
  }
  .st-a {
    --r: 9deg;
    width: 150px;
  }
  .st-b {
    --r: -7deg;
    width: 130px;
  }
  .st-c {
    --r: 6deg;
    width: 128px;
  }
  .st-d {
    --r: -8deg;
    width: 150px;
  }
  .ribbon {
    display: block;
    width: min(520px, 78%);
    height: auto;
    margin: 80px 0 -150px auto;
    pointer-events: none;
  }
  .ribbon-top {
    margin: 84px auto -30px 0;
    width: min(330px, 62%);
  }
  .run-page {
    padding-top: 40px;
  }
  .run-page h1 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(44px, 6.4vw, 84px);
    line-height: 0.98;
    letter-spacing: -0.015em;
  }
  .steps a {
    color: var(--cream);
  }
  @media (max-width: 900px) {
    .sticker {
      position: static;
      display: block;
      width: 92px;
      margin: 0 0 14px;
    }
    .hero::before {
      height: 360px;
      background-size: 900px auto;
    }
    .ribbon {
      margin-bottom: -40px;
    }
  }
  .wall-photo {
    position: relative;
  }
  .scene {
    display: block;
    width: min(460px, 70%);
    height: auto;
    margin: 110px 0 0 auto;
    opacity: 0.75;
    pointer-events: none;
  }
  .eyebrow a {
    color: inherit;
  }
  .section-sub a {
    color: inherit;
    text-decoration-color: var(--red);
  }
  .ask-next {
    margin-top: 110px;
    text-align: center;
    padding: 0 24px;
  }
  .ask-next h2 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(40px, 6vw, 72px);
    line-height: 1;
  }
  .ask-next p {
    margin: 16px auto 0;
    max-width: 560px;
    color: var(--muted);
    font-size: 20px;
  }
  .ask-next .hero-actions {
    margin-top: 28px;
  }
  .bar i {
    transition: none;
  }
`

export default Wrap
