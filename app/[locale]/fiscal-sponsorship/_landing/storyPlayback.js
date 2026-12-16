const enter = { opacity: 0, transform: "translateY(16px) scale(.98)" };
const shown = { opacity: 1, transform: "none" };
const exit = { opacity: 0, transform: "translateY(-12px) scale(.97)" };
const hidden = { opacity: 0 };
const visible = { opacity: 1 };

// Times in milliseconds. A step can span several effects on the same screen.
const stories = {
  donations: {
    steps: [0, 4000, 7100, 10400, 14400],
    stills: [3450, 5600, 9060, 12200],
    draw({ screen, type, press, track, fade, insert }) {
      screen(".gift-form", 0, 4000);
      screen(".gift-mail", 4000, 7100);
      screen(".gift-device", 7100, 14400);
      type(".gift-amount", 260, 710);
      type(".gift-name", 805, 1450);
      type(".gift-email", 1570, 2470);
      type(".gift-note", 2560, 3380);
      fade(".gift-zero", 260, false);
      fade(".gift-fee", 340);
      press(".gift-continue", 3500);

      // Scroll the tabular amounts in sync with the incoming ledger entry.
      track(".gift-counter > div", [
        [7900, { transform: "none", easing: "steps(10, end)" }],
        [8800, { transform: "translateY(-1000%)" }],
      ]);
      insert(".gift-ledger", ".gift-credit", 7900);
      track(".gift-handset", [
        [7700, shown],
        [8560, { transform: "translateY(3%) scale(1.13)" }],
        [9860, { transform: "translateY(3%) scale(1.13)" }],
        [10540, shown],
      ]);
      track(".gift-overview", [
        [10200, shown],
        [10500, { opacity: 0, transform: "translateX(-25%)" }],
      ]);
      track(".gift-process", [
        [10200, { opacity: 0, transform: "translateX(40%)" }],
        [10600, shown],
      ]);
      press(".gift-tap", 11100);
      track(".gift-contactless", [
        [11400, { opacity: 0, transform: "translate(95%, -65%) rotate(24deg)" }],
        [11900, { opacity: 1, transform: "translate(28%, -14%) rotate(13deg)" }],
        [12180, { opacity: 1, transform: "rotate(6deg) scale(.94)" }],
        [12450, { opacity: 1, transform: "rotate(6deg) scale(.94)" }],
        [12900, { opacity: 0, transform: "translate(90%, -64%) rotate(22deg)" }],
      ]);
      fade(".gift-ready", 12500, false);
      fade(".gift-success", 12650);
      track(".gift-success .gift-disc", [
        [12650, { transform: "scale(.5)" }],
        [13000, { transform: "scale(1.08)" }],
        [13250, shown],
      ]);
    },
  },
  cards: {
    steps: [0, 3200, 6100, 9200, 13200],
    stills: [2400, 5150, 8070, 12650],
    draw({ screen, press, track, fade, insert }) {
      screen(".gift-order", 0, 3200);
      screen(".gift-device", 3200, 9200);
      screen(".gift-mail", 9200, 13200);
      press(".gift-virtual", 640);
      fade(".gift-ring", 780);
      press(".gift-issue", 2590);
      track(".gift-plastic", [
        [3340, { opacity: 0, transform: "translateY(24%) rotate(-7deg)" }],
        [4070, shown],
      ]);
      track(".gift-spend", [
        [6050, shown],
        [6840, { transform: "translateY(-7em)" }],
      ]);
      insert(".gift-history", ".gift-purchase", 6910);
      track(".gift-handset", [
        [6200, shown],
        [7220, { transform: "translateY(-5%) scale(1.14)" }],
      ]);
      track(".gift-reply", [
        [10200, { opacity: 0, transform: "translate(70%, 170%) rotate(16deg)" }],
        [10800, { opacity: 1, transform: "translateY(36%) rotate(6deg)" }],
        [11300, { opacity: 1, transform: "translateY(36%) rotate(6deg)" }],
        [11800, { opacity: 0, transform: "translate(-40%, -60%) scale(.2)" }],
      ]);
      fade(".gift-missing", 11650, false);
      track(".gift-attached", [
        [11700, enter],
        [12100, shown],
      ]);
    },
  },
  reimbursements: {
    steps: [0, 3250, 7100, 10800, 14100],
    stills: [2250, 6050, 8300, 12900],
    draw({ screen, press, track, fade }) {
      screen(".gift-mail", 0, 3250);
      screen(".gift-report", 3250, 10800);
      screen(".gift-paid", 10800, 14100);
      press(".gift-mail > p u", 2640);
      track(".gift-file", [
        [
          4200,
          {
            opacity: 0,
            transform: "translate(110%, -85%) rotate(15deg) scale(1.4)",
          },
        ],
        [5000, shown],
      ]);
      fade(".receipt-ticket", 4330, false);
      press(".gift-submit", 6460);
      fade(".gift-draft", 6890, false);
      fade(".card__banner .gift-review", 7080);
      press(".gift-approve", 8820);
      track(".gift-person .gift-review, .gift-approve", [
        [7080, hidden],
        [7260, visible],
        [9190, visible],
        [9370, hidden],
      ]);
      fade(".gift-pending", 9350);
      track(".gift-paid .badge", [
        [11100, enter],
        [11550, shown],
      ]);
      track(".gift-payout", [
        [11450, enter],
        [11900, shown],
      ]);
    },
  },
  contractors: {
    steps: [0, 4000, 9600, 12900, 16500],
    stills: [3350, 7070, 11600, 15100],
    draw({ screen, type, press, track, fade }) {
      screen(".gift-contract", 0, 4000);
      screen(".gift-onboarding", 4000, 9600);
      screen(".gift-invoice", 9600, 12900);
      screen(".gift-payment", 12900, 16500);

      type(".gift-role", 280, 990);
      type(".gift-rate", 1200, 1670);
      fade(".gift-dates", 1800);
      type(".gift-purpose", 2100, 3120);
      press(".gift-continue", 3440);

      // Reboot and HCB have already signed when Maya opens the checklist.
      for (const [index, start] of [5200, 6590, 7970].entries()) {
        const row = ".gift-task:nth-child(" + (index + 3) + ")";
        press(row + " .btn", start);
        fade(row + " .gift-number", start + 320, false);
        track(row + " .btn", [
          [index === 1 ? 5520 : 4000, hidden],
          [index === 1 ? 5710 : 4200, visible],
          [start + 320, visible],
          [start + 500, hidden],
        ]);
        track(row + " .gift-done", [
          [start + 390, { opacity: 0, transform: "scale(.65)" }],
          [start + 670, { opacity: 1, transform: "scale(1.1)" }],
          [start + 850, shown],
        ]);
      }
      press(".gift-decision .bg-success", 12200);
      track(".gift-payment .badge", [
        [13250, enter],
        [13700, shown],
      ]);
      track(".gift-bank", [
        [13600, enter],
        [14050, shown],
      ]);
    },
  },
  integrations: {
    steps: [0, 4800, 8700, 11500, 15800],
    stills: [3900, 8000, 11400, 13800],
    draw({ screen, type, press, track, fade }) {
      screen(".hcb-chat-request", 0, 8700);
      screen(".hcb-chat-results", 8700, 15800);
      fade(".hcb-chat-lookup", 650);
      fade(".hcb-chat-ledger", 1150);
      fade(".hcb-chat-total", 2700);
      fade(".hcb-chat-idle", 4600, false);
      track(".hcb-chat-attachments", [
        [4750, enter],
        [5100, shown],
      ]);
      fade(".hcb-chat-results .hcb-chat-activity", 9160);
      track(".hcb-chat-request .hcb-chat-file", [
        [5100, enter],
        [5500, shown],
      ]);
      fade(".hcb-chat-working", 10200, false);
      fade(".hcb-chat-used", 10380);
      fade(".hcb-chat-table", 10400);
      for (let i = 0; i < 3; i++) {
        const row = " .hcb-chat-row:nth-child(" + (i + 2) + ")";
        track(".hcb-chat-ledger" + row, [
          [1350 + i * 420, enter],
          [1700 + i * 420, shown],
        ]);
        track(".hcb-chat-table" + row, [
          [10500 + i * 280, enter],
          [10800 + i * 280, shown],
        ]);
      }
      type(".hcb-chat-prompt", 5550, 7800);
      press(".hcb-chat-attachments .hcb-chat-round", 8110);
      track(".hcb-chat-uploading", [
        [11400, hidden],
        [11600, visible],
        [12600, visible],
        [12780, hidden],
      ]);
      fade(".hcb-chat-stop", 12600, false);
      fade(".hcb-chat-voice, .hcb-chat-done", 12780);
      fade(".hcb-chat-actions", 13200);
    },
  },
  books: {
    steps: [0, 4000, 7100, 10900],
    stills: [3300, 6250, 9900],
    draw({ screen, type, press, track, fade }) {
      screen(".gift-settings", 0, 4000);
      screen(".gift-books", 4000, 10900);
      fade(".gift-switch span", 550);
      track(".gift-switch i", [
        [550, shown],
        [880, { transform: "translateX(93%)" }],
      ]);
      track(".gift-message", [
        [740, enter],
        [1180, shown],
      ]);
      type(".gift-message", 1370, 2860);
      press(".gift-update", 3420);
      track(".public-message", [
        [4220, enter],
        [4590, shown],
      ]);
      track(".gift-table", [
        [4520, enter],
        [5020, shown],
      ]);
      fade(".gift-placeholder", 7110, false);
      type(".gift-filter", 7330, 8170);
      fade(".gift-clear", 8240);
      track(".gift-match ~ div", [
        [8240, shown],
        [8620, exit],
      ]);
    },
  },
};

// Every track shares one Web Animations timeline. Create the effects only
// once the panel is visible, and seek them together for the static steps.
export function storyPlayback(root) {
  const { steps, stills, draw } = stories[root.parentElement.dataset.img];
  const duration = steps.at(-1);
  const animations = [];
  const opening = root.querySelector(".gift-stage > :first-child");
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
    root.querySelectorAll(selector).forEach((node) => {
      // Reset the opening screen's fields while it is still out of view.
      const loop = [...keys];
      if (node !== opening && opening.contains(node)) {
        const reset = (duration - 400) / duration;
        loop.push({ ...keys.at(-1), offset: reset }, { ...keys[0], offset: reset });
      }
      loop.push({ ...loop.at(-1), offset: 1 });
      const animation = node.animate(loop, { duration, iterations: Infinity });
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
    frames.push([end - 320, shown], [end - 60, exit]);
    if (start === 0) frames.push([duration - 280, enter], [duration, shown]);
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
    for (const animation of animations) {
      if (play) animation.play();
      else animation.pause();
    }
    toggle.setAttribute("aria-label", paused ? toggle.dataset.play : toggle.dataset.pause);
    toggle.dataset.paused = String(paused);
  }
  function preference() {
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
  reduced.addEventListener("change", preference, options);
  document.addEventListener("visibilitychange", sync, options);
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  observer.observe(root);
  const active = new MutationObserver(sync);
  active.observe(root.parentElement, {
    attributes: true,
    attributeFilter: ["inert"],
  });
  preference();
  return () => {
    events.abort();
    active.disconnect();
    observer.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
}
