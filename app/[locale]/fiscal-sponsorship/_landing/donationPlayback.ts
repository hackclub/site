// Every effect uses the same clock. Seeking to a still also freezes the typing,
// receipt, list insertions and phone movement at the corresponding instant.
export function donationPlayback(root: HTMLElement) {
  const duration = 14400;
  const steps = [0, 4050, 7300, 10400, duration];
  const stills = [3500, 5500, 9650, 13500];
  const animations: Animation[] = [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = root.querySelector<HTMLButtonElement>("[data-toggle]")!;
  const replay = root.querySelector<HTMLButtonElement>("[data-replay]")!;
  const buttons = root.querySelectorAll<HTMLButtonElement>("[data-step]");
  const events = new AbortController();
  const options = { signal: events.signal };
  let inView = false;
  let paused = false;

  function track(selector: string, frames: [number, Keyframe][]) {
    const keys = frames.map(([ms, frame]) => ({
      offset: ms / duration,
      easing: "cubic-bezier(.22,1,.36,1)",
      ...frame,
    }));
    // Explicit first/last frames keep each effect steady outside its turn.
    keys.unshift({ ...keys[0], offset: 0 });
    keys.push({ ...keys[keys.length - 1], offset: 1 });
    root.querySelectorAll(selector).forEach((node) => {
      const animation = node.animate(keys, { duration, iterations: Infinity });
      animation.pause();
      animations.push(animation);
    });
  }
  function reveal(selector: string, start: number, end: number) {
    track(selector, [
      [start, { opacity: 0, transform: "translateY(10px)" }],
      [end, { opacity: 1, transform: "none" }],
    ]);
  }
  const enter = { opacity: 0, transform: "translateY(16px) scale(.98)" };
  const shown = { opacity: 1, transform: "none" };
  const exit = { opacity: 0, transform: "translateY(-12px) scale(.97)" };
  track(".gift-form", [
    [0, shown],
    [3800, shown],
    [4050, exit],
    [14100, enter],
    [14400, shown],
  ]);
  track(".gift-mail", [
    [3960, enter],
    [4350, shown],
    [7050, shown],
    [7330, exit],
  ]);
  track(".gift-device", [
    [7170, enter],
    [7620, shown],
    [14000, shown],
    [14310, exit],
  ]);

  // The text is laid out once. A stepped reveal avoids updating inputs or
  // causing the page to reflow for every letter.
  for (const [field, start, end] of [
    ["amount", 260, 710],
    ["name", 805, 1450],
    ["email", 1570, 2470],
    ["note", 2560, 3380],
  ] as const) {
    const selector = ".gift-" + field;
    const length = root.querySelector(selector + " .gift-text")!.textContent.length;
    track(selector + " .gift-text", [
      [start, { clipPath: "inset(0 100% 0 0)", easing: "steps(" + length + ", end)" }],
      [end, { clipPath: "inset(0)" }],
    ]);
    track(selector + " .gift-input", [
      [start - 80, { boxShadow: "none" }],
      [start, { boxShadow: "0 0 0 2px #338eda" }],
      [end, { boxShadow: "0 0 0 2px #338eda" }],
      [end + 100, { boxShadow: "none" }],
    ]);
  }
  track(".gift-zero", [
    [260, { opacity: 1 }],
    [340, { opacity: 0 }],
  ]);
  track(".gift-fee", [
    [340, { opacity: 0 }],
    [500, { opacity: 1 }],
  ]);
  track(".gift-continue", [
    [3500, shown],
    [3660, { transform: "scale(.95)", opacity: 0.76 }],
    [3830, shown],
  ]);
  track(".gift-account", [
    [10200, shown],
    [10540, { opacity: 0, transform: "translateX(-25%)" }],
  ]);
  track(".gift-spend", [
    [10200, { opacity: 0, transform: "translateX(40%)" }],
    [10580, shown],
    [12300, shown],
    [12900, { transform: "translateY(-5em)", opacity: 1 }],
  ]);
  track(".gift-before", [
    [8070, shown],
    [8340, exit],
  ]);
  reveal(".gift-after", 8140, 8490);
  track(".gift-ledger", [
    [8100, { transform: "translateY(-6.25em)" }],
    [8570, shown],
  ]);
  reveal(".gift-credit", 8140, 8510);
  track(".gift-handset", [
    [10850, shown],
    [11400, { transform: "translateX(-22%) scale(.62) rotate(3deg)" }],
    [11900, { transform: "translateX(-10%) scale(.74) rotate(10deg)" }],
    [12150, { transform: "translateX(-10%) scale(.74) rotate(10deg)" }],
    [12800, shown],
  ]);
  track(".gift-reader", [
    [10850, enter],
    [11400, shown],
    [12280, shown],
    [12650, exit],
  ]);
  track(".gift-signal", [
    [11500, { opacity: 0.2, transform: "scale(.8)" }],
    [11950, shown],
    [12140, { opacity: 0.5 }],
    [12300, shown],
  ]);
  track(".gift-history", [
    [12400, { transform: "translateY(-3.125em)" }],
    [12850, shown],
  ]);
  reveal(".gift-purchase", 12450, 12900);

  buttons.forEach((button, i) => {
    const start = steps[i],
      end = steps[i + 1];
    track('[data-step="' + i + '"] .gift-progress', [
      [start, { transform: "scaleX(0)", easing: "linear" }],
      [end, { transform: "scaleX(1)" }],
    ]);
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
  function seek(step?: number) {
    animations.forEach((animation) => {
      animation.currentTime = step === undefined ? 0 : stills[step];
    });
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(step === index)));
  }
  function sync() {
    const play =
      inView && !document.hidden && !root.closest("[inert]") && !paused && !reduced.matches;
    for (const animation of animations) {
      if (play) animation.play();
      else animation.pause();
    }
    toggle.setAttribute("aria-label", paused ? toggle.dataset.play! : toggle.dataset.pause!);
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
  active.observe(root.parentElement!, { attributes: true, attributeFilter: ["inert"] });
  preference();
  return () => {
    events.abort();
    active.disconnect();
    observer.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
}
