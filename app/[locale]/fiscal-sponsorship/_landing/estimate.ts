const pricing = {
  hcbPercent: 7,
  sponsorPercent: [8, 15],
  setupEstimate: { lean: 1000, funderReady: 6000 },
  nonprofit: [
    { raised: 50000, lean: 3300, funderReady: 11500 },
    { raised: 100000, lean: 10600, funderReady: 15600 },
    { raised: 250000, lean: 14500, funderReady: 40600 },
    { raised: 500000, lean: 25100, funderReady: 66800 },
    { raised: 1000000, lean: 50800, funderReady: 102500 },
  ],
};
export function yearOneCosts(raised: number) {
  const { hcbPercent, sponsorPercent, setupEstimate, nonprofit } = pricing;
  const index = nonprofit.findIndex((point) => point.raised >= raised);
  const upper = nonprofit[index];
  const lower = nonprofit[index - 1] ?? { raised: 0, ...setupEstimate };
  const fraction = (raised - lower.raised) / (upper.raised - lower.raised);
  const interpolate = (key: "lean" | "funderReady") =>
    Math.round(lower[key] + fraction * (upper[key] - lower[key]));
  const percent = (rate: number) => Math.round((raised * rate) / 100);

  return {
    hcb: [percent(hcbPercent)],
    sponsor: sponsorPercent.map(percent),
    nonprofit: [interpolate("lean"), interpolate("funderReady")],
  };
}
