// The other fiscal sponsor range excludes any minimum annual fee.
export function estimate(raised: number) {
  const fee = Math.round(raised * 0.07);
  return {
    fee,
    hcb: raised - fee,
    other: [Math.round(raised * 0.85), Math.round(raised * 0.92)],
    nonprofit: [Math.round(raised * 0.7) - 15000, Math.round(raised * 0.8) - 5000],
  } as const;
}
