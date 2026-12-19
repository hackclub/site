const enter = { opacity: 0, transform: "translateY(16px) scale(.98)" };
const shown = { opacity: 1, transform: "none" };
const exit = { opacity: 0, transform: "translateY(-12px) scale(.97)" };
const hidden = { opacity: 0 };
const visible = { opacity: 1 };

// Times in milliseconds. A step can span several effects on the same screen.
const stories = {
  donations: {
    steps: [0, 4000, 6400, 9150, 12950],
    stills: [3450, 5250, 8160, 10750],
    draw({ screen, type, press, track, fade, insert }) {
      screen(".gift-form", 0, 4000);
      screen(".gift-mail", 4000, 6400);
      screen(".gift-device", 6400, 12950);
      type(".gift-amount", 260, 710);
      type(".gift-name", 805, 1450);
      type(".gift-email", 1570, 2470);
      type(".gift-note", 2560, 3380);
      fade(".gift-zero", 260, false);
      fade(".gift-fee", 340);
      press(".gift-continue", 3500);

      // Each full turn of the ones wheel advances the tens wheel one digit.
      const settled = 7900;
      track(".gift-wheel", [
        [7000, { transform: "none" }],
        [settled, { transform: "translateY(calc(1.2em - 100%))" }],
      ]);
      // Render the settled amount on one baseline, independent of wheel rounding.
      track(".gift-roll", [
        [settled, visible],
        [settled, hidden],
      ]);
      track(".gift-settled", [
        [settled, hidden],
        [settled, visible],
      ]);
      insert(".gift-ledger", ".gift-credit", 7000);
      track(".gift-handset", [
        [6800, shown],
        [7660, { transform: "translateY(3%) scale(1.13)" }],
        [8610, { transform: "translateY(3%) scale(1.13)" }],
        [9290, shown],
      ]);
      track(".gift-overview", [
        [8950, shown],
        [9250, { opacity: 0, transform: "translateX(-25%)" }],
      ]);
      track(".gift-process", [
        [8950, { opacity: 0, transform: "translateX(40%)" }],
        [9350, shown],
      ]);
      press(".gift-tap", 9650);
      track(".gift-contactless", [
        [9950, { opacity: 0, transform: "translate(95%, -65%) rotate(24deg)" }],
        [10450, { opacity: 1, transform: "translate(28%, -14%) rotate(13deg)" }],
        [10730, { opacity: 1, transform: "rotate(6deg) scale(.94)" }],
        [11000, { opacity: 1, transform: "rotate(6deg) scale(.94)" }],
        [11450, { opacity: 0, transform: "translate(90%, -64%) rotate(22deg)" }],
      ]);
      fade(".gift-ready", 11050, false);
      fade(".gift-success", 11200);
      track(".gift-success .gift-disc", [
        [11200, { transform: "scale(.5)" }],
        [11550, { transform: "scale(1.08)" }],
        [11800, shown],
      ]);
    },
  },
  cards: {
    steps: [0, 2220, 4300, 6900, 10570],
    stills: [1420, 3700, 6000, 10020],
    draw({ screen, press, track, fade, insert }) {
      screen(".gift-order", 0, 2220);
      screen(".gift-device", 2220, 6900);
      screen(".gift-mail", 6900, 10570);
      press(".gift-virtual", 470);
      fade(".gift-ring", 610);
      press(".gift-issue", 1610);
      track(".gift-plastic", [
        [2360, { opacity: 0, transform: "translateY(24%) rotate(-7deg)" }],
        [3090, shown],
      ]);
      track(".gift-spend", [
        [4250, shown],
        [5040, { transform: "translateY(-7em)" }],
      ]);
      insert(".gift-history", ".gift-purchase", 5110);
      track(".gift-handset", [
        [4400, shown],
        [5420, { transform: "translateY(-5%) scale(1.14)" }],
      ]);
      track(".gift-reply", [
        [7570, { opacity: 0, transform: "translate(70%, 170%) rotate(16deg)" }],
        [8170, { opacity: 1, transform: "translateY(36%) rotate(6deg)" }],
        [8670, { opacity: 1, transform: "translateY(36%) rotate(6deg)" }],
        [9170, { opacity: 0, transform: "translate(-40%, -60%) scale(.2)" }],
      ]);
      fade(".gift-missing", 9020, false);
      track(".gift-attached", [
        [9070, enter],
        [9470, shown],
      ]);
    },
  },
  reimbursements: {
    steps: [0, 2190, 4980, 7910, 10920],
    stills: [1190, 3930, 5740, 9720],
    draw({ screen, press, track, fade }) {
      screen(".gift-mail", 0, 2190);
      screen(".gift-report", 2190, 7910);
      screen(".gift-paid", 7910, 10920);
      press(".gift-mail > p u", 1580);
      track(".gift-file", [
        [
          2850,
          {
            opacity: 0,
            transform: "translate(110%, -85%) rotate(15deg) scale(1.4)",
          },
        ],
        [3650, shown],
      ]);
      fade(".receipt-ticket", 2980, false);
      press(".gift-submit", 4340);
      fade(".gift-draft", 4770, false);
      fade(".card__banner .gift-review", 4960);
      press(".gift-approve", 6140);
      track(".gift-person .gift-review, .gift-approve", [
        [4960, hidden],
        [5140, visible],
        [6510, visible],
        [6690, hidden],
      ]);
      fade(".gift-pending", 6670);
      track(".gift-paid .badge", [
        [8210, enter],
        [8660, shown],
      ]);
      track(".gift-payout", [
        [8560, enter],
        [9010, shown],
      ]);
    },
  },
  contractors: {
    steps: [0, 4000, 8230, 10400, 13640],
    stills: [3350, 5810, 9280, 12240],
    draw({ screen, type, press, track, fade }) {
      screen(".gift-contract", 0, 4000);
      screen(".gift-onboarding", 4000, 8230);
      screen(".gift-invoice", 8230, 10400);
      screen(".gift-payment", 10400, 13640);

      type(".gift-role", 280, 990);
      type(".gift-rate", 1200, 1670);
      fade(".gift-dates", 1800);
      type(".gift-purpose", 2100, 3120);
      press(".gift-continue", 3440);

      // Reboot and HCB have already signed when Maya opens the checklist.
      const actions = [4900, 5910, 6910];
      for (const [index, start] of actions.entries()) {
        const row = ".gift-task:nth-child(" + (index + 3) + ")";
        const current = index === 0 ? 4000 : actions[index - 1] + 320;
        const highlight = { backgroundColor: "#338eda12" };
        const clear = { backgroundColor: "transparent" };
        track(row, [
          [current, clear],
          [current + 180, highlight],
          [start + 320, highlight],
          [start + 500, clear],
        ]);
        const marker =
          index === 2
            ? { color: "var(--info)" }
            : { backgroundColor: "var(--info)", color: "white" };
        track(row + " .gift-number", [
          [
            current,
            { color: "#8492a6", backgroundColor: index === 2 ? "transparent" : "#8492a626" },
          ],
          [current + 180, marker],
        ]);
        press(row + " .btn", start);
        fade(row + " .gift-number", start + 320, false);
        track(row + " .btn", [
          [index === 1 ? current : 4000, hidden],
          [index === 1 ? current + 180 : 4200, visible],
          [start + 320, visible],
          [start + 500, hidden],
        ]);
        track(row + " .gift-done", [
          [start + 390, { opacity: 0, transform: "scale(.65)" }],
          [start + 670, { opacity: 1, transform: "scale(1.1)" }],
          [start + 850, shown],
        ]);
      }
      press(".gift-decision .bg-success", 9700);
      track(".gift-payment .badge", [
        [10750, enter],
        [11200, shown],
      ]);
      track(".gift-bank", [
        [11100, enter],
        [11550, shown],
      ]);
    },
  },
  integrations: {
    steps: [0, 3780, 7340, 9750, 13340],
    stills: [3200, 6640, 9650, 11790],
    draw({ screen, type, press, track, fade }) {
      screen(".hcb-chat-request", 0, 7340);
      screen(".hcb-chat-results", 7340, 13340);
      fade(".hcb-chat-lookup", 480);
      fade(".hcb-chat-ledger", 980);
      fade(".hcb-chat-total", 2530);
      fade(".hcb-chat-idle", 3580, false);
      track(".hcb-chat-attachments", [
        [3730, enter],
        [4080, shown],
      ]);
      fade(".hcb-chat-results .hcb-chat-activity", 7800);
      track(".hcb-chat-request .hcb-chat-file", [
        [4080, enter],
        [4480, shown],
      ]);
      fade(".hcb-chat-working", 8450, false);
      fade(".hcb-chat-used", 8630);
      fade(".hcb-chat-table", 8650);
      for (let i = 0; i < 3; i++) {
        const row = " .hcb-chat-row:nth-child(" + (i + 2) + ")";
        track(".hcb-chat-ledger" + row, [
          [1180 + i * 420, enter],
          [1530 + i * 420, shown],
        ]);
        track(".hcb-chat-table" + row, [
          [8750 + i * 280, enter],
          [9050 + i * 280, shown],
        ]);
      }
      type(".hcb-chat-prompt", 4530, 6440);
      press(".hcb-chat-attachments .hcb-chat-round", 6750);
      track(".hcb-chat-uploading", [
        [9650, hidden],
        [9850, visible],
        [10590, visible],
        [10770, hidden],
      ]);
      fade(".hcb-chat-stop", 10590, false);
      fade(".hcb-chat-voice, .hcb-chat-done", 10770);
      fade(".hcb-chat-actions", 11190);
    },
  },
  books: {
    steps: [0, 3500, 5600, 8800],
    stills: [2800, 5030, 8120],
    draw({ screen, type, press, track, fade }) {
      screen(".gift-settings", 0, 3500);
      screen(".gift-books", 3500, 8800);
      fade(".gift-switch span", 550);
      track(".gift-switch i", [
        [550, shown],
        [880, { transform: "translateX(93%)" }],
      ]);
      track(".gift-message", [
        [740, enter],
        [1180, shown],
      ]);
      type(".gift-message", 1290, 2580);
      press(".gift-update", 2920);
      track(".public-message", [
        [3720, enter],
        [4090, shown],
      ]);
      track(".gift-table", [
        [4020, enter],
        [4520, shown],
      ]);
      fade(".gift-placeholder", 5610, false);
      type(".gift-filter", 5830, 6670);
      fade(".gift-clear", 6740);
      track(".gift-match ~ div", [
        [6740, shown],
        [7120, exit],
      ]);
    },
  },
};

// Every track shares one Web Animations timeline. Create the effects only
// once the panel is visible, and seek them together for the static steps.
export function storyPlayback(root, onFinish) {
  const { steps, stills, draw } = stories[root.parentElement.dataset.img];
  const duration = steps.at(-1);
  const animations = [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = root.querySelector("[data-toggle]");
  const replay = root.querySelector("[data-replay]");
  const buttons = root.querySelectorAll("[data-step]");
  const events = new AbortController();
  const options = { signal: events.signal };
  let inView = false;
  let paused = false;

  function track(selector, frames) {
    const keys = frames.map(([ms, frame]) => ({
      offset: ms / duration,
      easing: "cubic-bezier(.22,1,.36,1)",
      ...frame,
    }));
    keys.unshift({ ...keys[0], offset: 0 });
    keys.push({ ...keys.at(-1), offset: 1 });
    root.querySelectorAll(selector).forEach((node) => {
      const animation = node.animate(keys, { duration, fill: "forwards" });
      animation.pause();
      animations.push(animation);
    });
  }

  function screen(selector, start, end) {
    const frames =
      start === 0
        ? [[0, shown]]
        : [
            [start - 250, enter],
            [start + 340, shown],
          ];
    // Hold the last screen through the crossfade to the next feature.
    if (end < duration) frames.push([end - 320, shown], [end - 60, exit]);
    track(selector, frames);
  }

  function press(selector, start) {
    track(selector, [
      [start, { transform: "none" }],
      [start + 160, { transform: "scale(.95)" }],
      [start + 340, { transform: "none" }],
    ]);
  }

  function fade(selector, start, show = true) {
    track(selector, [
      [start, show ? hidden : visible],
      [start + 180, show ? visible : hidden],
    ]);
  }

  // Counter-translate the text inside a moving overflow mask so each
  // character appears in place without animating clip paths or layout.
  function type(field, start, end) {
    const selector = field + " .gift-text";
    const length = root.querySelector(selector).textContent.length;
    const easing = "steps(" + length + ", end)";
    for (const [target, transform] of [
      [selector, "translateX(-100%)"],
      [selector + " > span", "translateX(100%)"],
    ]) {
      track(target, [
        [start, { transform, easing }],
        [end, { transform: "none" }],
      ]);
    }
    track(field + " .gift-focus", [
      [start - 80, hidden],
      [start, visible],
      [end, visible],
      [end + 100, hidden],
    ]);
  }

  function insert(list, row, start) {
    track(list, [
      [start, { transform: "translateY(-3.125em)" }],
      [start + 520, shown],
    ]);
    track(row, [
      [start, { opacity: 0, transform: "translateX(-18%)" }],
      [start + 530, shown],
    ]);
    track(row + " .gift-flash", [
      [start, hidden],
      [start + 440, visible],
      [start + 1150, visible],
      [start + 1870, hidden],
    ]);
  }

  function initialize() {
    draw({ screen, type, press, track, fade, insert });
    buttons.forEach((button, i) => {
      track('[data-step="' + i + '"] .gift-progress', [
        [steps[i], { transform: "scaleX(0)", easing: "linear" }],
        [steps[i + 1], { transform: "scaleX(1)" }],
      ]);
    });
    // All tracks share a duration, so only one should advance the tour.
    animations[0].addEventListener("finish", sync, options);
    seek(reduced.matches ? 0 : undefined);
  }
  buttons.forEach((button, i) => {
    button.addEventListener(
      "click",
      () => {
        paused = true;
        seek(i);
        sync();
      },
      options,
    );
  });
  function seek(step) {
    animations.forEach((animation) => {
      animation.currentTime = step === undefined ? 0 : stills[step];
    });
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(step === index)));
  }
  function sync() {
    const active = inView && !document.hidden && !root.closest("[inert]");
    if (active && !animations.length) initialize();
    const play = active && !paused && !reduced.matches;
    if (play && animations[0].currentTime >= duration) {
      onFinish();
      return;
    }
    for (const animation of animations) {
      if (play) animation.play();
      else animation.pause();
    }
    toggle.setAttribute("aria-label", paused ? toggle.dataset.play : toggle.dataset.pause);
    toggle.dataset.paused = String(paused);
  }
  function restart() {
    paused = false;
    if (reduced.matches) seek(0);
    else seek();
    sync();
  }
  toggle.addEventListener(
    "click",
    () => {
      paused = !paused;
      buttons.forEach((button) => button.removeAttribute("aria-pressed"));
      sync();
    },
    options,
  );
  replay.addEventListener(
    "click",
    () => {
      paused = false;
      seek();
      sync();
    },
    options,
  );
  reduced.addEventListener("change", restart, options);
  document.addEventListener("visibilitychange", sync, options);
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  observer.observe(root);
  const active = new MutationObserver(() => {
    if (root.parentElement.inert) sync();
    else restart();
  });
  active.observe(root.parentElement, {
    attributes: true,
    attributeFilter: ["inert"],
  });
  restart();
  return () => {
    events.abort();
    active.disconnect();
    observer.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
}
