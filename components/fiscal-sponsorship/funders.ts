export type Funder = {
  name: string;
  src: string;
  href: string;
};

export type FunderLogo = Funder & {
  height: number;
};

export const FUNDERS = {
  gates: {
    name: "Gates Foundation",
    src: "/fiscal-sponsorship/funders/gates-foundation.svg",
    href: "https://www.gatesfoundation.org",
  },
  omidyar: {
    name: "Omidyar Network",
    src: "/fiscal-sponsorship/funders/omidyar-network.png",
    href: "https://omidyar.com",
  },
  sff: {
    name: "Survival and Flourishing Fund",
    src: "/fiscal-sponsorship/funders/sff.svg",
    href: "https://survivalandflourishing.fund",
  },
  goldman: {
    name: "Goldman Sachs Philanthropy Fund",
    src: "/fiscal-sponsorship/funders/goldman-sachs.svg",
    href: "https://www.goldmansachs.com/community-transformation/goldman-sachs-gives",
  },
  longview: {
    name: "Longview Philanthropy",
    src: "/fiscal-sponsorship/funders/longview-philanthropy.svg",
    href: "https://www.longview.org",
  },
  fli: {
    name: "Future of Life Institute",
    src: "/fiscal-sponsorship/funders/future-of-life-institute.svg",
    href: "https://futureoflife.org",
  },
  foundersPledge: {
    name: "Founders Pledge",
    src: "/fiscal-sponsorship/funders/founders-pledge.svg",
    href: "https://www.founderspledge.com",
  },
  coefficient: {
    name: "Coefficient Giving",
    src: "/fiscal-sponsorship/funders/coefficient-giving.svg",
    href: "https://coefficientgiving.org",
  },
  schmidt: {
    name: "Schmidt Sciences",
    src: "/fiscal-sponsorship/funders/schmidt-sciences.svg",
    href: "https://www.schmidtsciences.org",
  },
  renaissance: {
    name: "Renaissance Philanthropy",
    src: "/fiscal-sponsorship/funders/renaissance-philanthropy.png",
    href: "https://www.renaissancephilanthropy.org",
  },
  bluedot: {
    name: "BlueDot Impact",
    src: "/fiscal-sponsorship/funders/bluedot-impact.svg",
    href: "https://bluedot.org",
  },
  sloan: {
    name: "Alfred P. Sloan Foundation",
    src: "/fiscal-sponsorship/funders/sloan-foundation.png",
    href: "https://sloan.org",
  },
  ford: {
    name: "Ford Foundation",
    src: "/fiscal-sponsorship/funders/ford-foundation.png",
    href: "https://www.fordfoundation.org",
  },
  hewlett: {
    name: "William & Flora Hewlett Foundation",
    src: "/fiscal-sponsorship/funders/hewlett-foundation.png",
    href: "https://hewlett.org",
  },
  rbf: {
    name: "Rockefeller Brothers Fund",
    src: "/fiscal-sponsorship/funders/rockefeller-brothers-fund.png",
    href: "https://www.rbf.org",
  },
  argosy: {
    name: "Argosy Foundation",
    src: "/fiscal-sponsorship/funders/argosy-foundation.png",
    href: "https://www.argosyfnd.org",
  },
} as const satisfies Record<string, Funder>;

export const MARQUEE_FUNDER_LOGOS: FunderLogo[] = [
  { ...FUNDERS.gates, height: 38 },
  { ...FUNDERS.omidyar, height: 28 },
  { ...FUNDERS.sff, height: 36 },
  { ...FUNDERS.goldman, height: 36 },
  { ...FUNDERS.longview, height: 32 },
  { ...FUNDERS.fli, height: 36 },
  { ...FUNDERS.foundersPledge, height: 34 },
  { ...FUNDERS.coefficient, height: 26 },
  { ...FUNDERS.schmidt, height: 34 },
  { ...FUNDERS.renaissance, height: 36 },
  { ...FUNDERS.bluedot, height: 26 },
  { ...FUNDERS.sloan, height: 30 },
  { ...FUNDERS.ford, height: 24 },
  { ...FUNDERS.hewlett, height: 64 },
  { ...FUNDERS.rbf, height: 30 },
  { ...FUNDERS.argosy, height: 36 },
];

export const PROOF_FUNDER_LOGOS: FunderLogo[] = [
  { ...FUNDERS.coefficient, height: 22 },
  { ...FUNDERS.sff, height: 31 },
  { ...FUNDERS.longview, height: 27 },
  { ...FUNDERS.bluedot, height: 22 },
  { ...FUNDERS.renaissance, height: 31 },
  { ...FUNDERS.fli, height: 32 },
  { ...FUNDERS.schmidt, height: 29 },
  { ...FUNDERS.gates, height: 31 },
  { ...FUNDERS.sloan, height: 25 },
  { ...FUNDERS.omidyar, height: 23 },
  { ...FUNDERS.foundersPledge, height: 29 },
  { ...FUNDERS.goldman, height: 32 },
  { ...FUNDERS.ford, height: 20 },
  { ...FUNDERS.hewlett, height: 60 },
  { ...FUNDERS.rbf, height: 24 },
];
