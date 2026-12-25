import type { NextConfig } from "next";
import { execSync } from "node:child_process";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const getCommitSha = (): string => {
  const sha =
    process.env.NEXT_PUBLIC_COMMIT_SHA ??
    process.env.VERCEL_GIT_COMMIT_SHA ??
    process.env.GITHUB_SHA;
  if (sha) return sha.slice(0, 6);

  try {
    return execSync("git describe --always --dirty", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "dev";
  }
};

const nextConfig: NextConfig = {
  output: process.env.VERCEL ? undefined : "standalone",
  trailingSlash: false,
  productionBrowserSourceMaps: true, // source maps are great for oss :)
  env: {
    NEXT_PUBLIC_COMMIT_SHA: getCommitSha(),
  },
  async headers() {
    return [
      {
        source: "/:path([^.]*)",
        headers: [{ key: "Vary", value: "Accept" }],
      },
      {
        source: "/api/v1/:path*",
        headers: [{ key: "Vary", value: "Accept-Encoding" }],
      },
    ];
  },
  async redirects() {
    return [
      ...["minecraft", "onboard", "replit", "sponsorship", "amas", "ship", "pizza"].map(
        (route) => ({
          source: `/${route}`,
          destination: `https://v3.hackclub.com/${route}`,
          permanent: true,
        }),
      ),
      { source: "/college-credit", destination: "/credit", permanent: true },
      {
        source: "/congressional-app-challenge",
        destination: "https://forms.hackclub.com/congressional-app-challenge",
        permanent: false,
      },
      {
        source: "/fiscal-sponsorship",
        has: [
          {
            type: "query",
            key: "referral",
            value: "aisafetyfunding",
          },
        ],
        destination: "https://hcb.hackclub.com/for/ai-safety",
        permanent: false,
      },
      {
        source: "/fiscal-sponsorship/apply",
        destination: "https://hcb.hackclub.com/applications/new",
        permanent: false,
      },
      {
        source: "/fiscal-sponsorship/di",
        destination: "/fiscal-sponsorship/destination-imagination",
        permanent: false,
      },
      {
        source: "/fiscal-sponsorship/mobile-app",
        destination: "/fiscal-sponsorship/mobile",
        permanent: true,
      },
      {
        source: "/hcb",
        destination: "/fiscal-sponsorship",
        permanent: true,
      },
      {
        source: "/hcb/:path*",
        destination: "/fiscal-sponsorship/:path*",
        permanent: true,
      },
      {
        source: "/arcade/power-hour",
        destination: "/arcade/power-hour/index.html",
        permanent: false,
      },
      {
        source: "/privacy",
        destination: "/privacy-and-terms",
        permanent: true,
      },
      {
        source: "/sprig",
        destination: "https://sprig.hackclub.com",
        permanent: true,
      },
      { source: "/start/", destination: "/", permanent: false },
      {
        source: "/slack_invite/",
        destination: "https://slack.hackclub.com",
        permanent: true,
      },
      // HCB used to live at /bank, and old links to it are still out there.
      { source: "/first", destination: "/fiscal-sponsorship/first", permanent: true },
      {
        source: "/bank/:program(frc|ftc|fll)",
        destination: "/fiscal-sponsorship/first",
        permanent: true,
      },
      { source: "/bank", destination: "/fiscal-sponsorship", permanent: true },
      { source: "/bank/:path*", destination: "/fiscal-sponsorship/:path*", permanent: true },
      {
        source: "/wom",
        destination: "/winter",
        permanent: false,
      },
      {
        source: "/workshops/slack",
        destination: "https://slack.hackclub.com",
        permanent: true,
      },
      {
        source: "/community",
        destination: "https://slack.hackclub.com",
        permanent: true,
      },
      { source: "/hack_camp", destination: "/camp", permanent: true },
      { source: "/branding", destination: "/brand", permanent: true },
      { source: "/ama/", destination: "/amas", permanent: false },
      { source: "/geohot", destination: "/amas/geohot", permanent: false },
      { source: "/sal", destination: "/amas/sal", permanent: false },
      { source: "/vitalik", destination: "/amas/vitalik", permanent: false },
      {
        source: "/open-source/",
        destination: "/opensource/",
        permanent: false,
      },
      { source: "/coc", destination: "/conduct", permanent: true },
      {
        source: "/code_of_conduct",
        destination: "/conduct",
        permanent: true,
      },
      {
        source: "/safeguarding-policy",
        destination: "/safeguarding",
        permanent: true,
      },
      {
        source: "/finder",
        destination: "https://finder.hackclub.com",
        permanent: true,
      },
      {
        source: "/stickers",
        destination: "https://stickers.hackclub.com",
        permanent: true,
      },
      {
        source: "/stickers/",
        destination: "https://stickers.hackclub.com",
        permanent: true,
      },
      {
        source: "/camp/",
        destination: "https://camp.hackclub.com",
        permanent: true,
      },
      {
        source: "/apply/",
        destination: "https://apply.hackclub.com",
        permanent: true,
      },
      {
        source: "/icons/",
        destination: "https://icons.hackclub.com",
        permanent: true,
      },
      {
        source: "/workshops/",
        destination: "https://workshops.hackclub.com/",
        permanent: false,
      },
      {
        source: "/workshops/([a-z_]+)/",
        destination: "https://workshops.hackclub.com/$1/",
        permanent: true,
      },
      {
        source: "/daysofservice/",
        destination: "https://daysofservice.hackclub.com",
        permanent: true,
      },
      {
        source: "/blot/",
        destination: "https://blot.hackclub.com",
        permanent: false,
      },
      {
        source: "/donate",
        destination: "/philanthropy",
        permanent: false,
      },
      {
        source: "/github",
        destination: "https://github.com/hackclub",
        permanent: true,
      },
      {
        source: "/nest",
        destination: "https://hackclub.app",
        permanent: true,
      },
      {
        source: "/security",
        destination: "https://security.hackclub.com",
        permanent: true,
      },
      {
        source: "/hardware",
        destination: "https://blueprint.hackclub.com",
        permanent: true,
      },
      {
        source: "/slack",
        destination: "https://slack.hackclub.com",
        permanent: true,
      },
      {
        source: "/events",
        destination: "https://events.hackclub.com",
        permanent: true,
      },
      {
        source: "/hackathons",
        destination: "https://hackathons.hackclub.com",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/security.txt",
        destination: "/.well-known/security.txt",
      },
      {
        source: "/index.md",
        destination: "/api/markdown",
      },
      {
        source: "/:path(.*)\\.md",
        destination: "/api/markdown/:path",
      },
      {
        source: "/sponsorship",
        destination: "/content/sponsorship",
      },
      {
        source: "/bin/beta",
        destination: "/bin/landing-new",
      },
      {
        source: "/covid19",
        destination: "/content/covid19",
      },
      {
        source: "/it-admins",
        destination: "/content/it-admins",
      },
      {
        source: "/sunsetting-som",
        destination: "/content/sunsetting-som",
      },
      {
        source: "/how-to-organize-a-hackathon",
        destination: "https://expandables.hackclub.dev/organizing.html",
      },
      {
        source: "/how-to-organize-a-hackathon/style.css",
        destination: "https://expandables.hackclub.dev/style.css",
      },
      {
        source: "/bin/",
        destination: "/bin/index.html",
      },
      {
        source: "/bin/selector/",
        destination: "/bin/selector/index.html",
      },
      {
        source: "/imprint",
        destination: "/content/imprint",
      },
    ];
  },
  images: {
    qualities: [75, 85, 100],
    remotePatterns: [
      { protocol: "https", hostname: "www.figma.com" },
      { protocol: "https", hostname: "assets.hackclub.com" },
      { protocol: "https", hostname: "cdn.hackclub.com" },
      { protocol: "https", hostname: "hcb.hackclub.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "v5.airtableusercontent.com" },
      { protocol: "https", hostname: "cachet.hackclub.com", pathname: "/users/**" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "github.com" },
      // HCB hands back whichever of these it has for a signed-in user's avatar.
      { protocol: "https", hostname: "gravatar.com", pathname: "/avatar/**" },
      { protocol: "https", hostname: "secure.gravatar.com", pathname: "/avatar/**" },
      { protocol: "https", hostname: "www.gravatar.com", pathname: "/avatar/**" },
      { protocol: "https", hostname: "ui-avatars.com", pathname: "/api/**" },
    ],
  },
};

export default withNextIntl(nextConfig);
