import withMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'hackclub.com' },
      { protocol: 'https', hostname: 'dl.airtable.com' },
      { protocol: 'https', hostname: 'emoji.slack-edge.com' },
      { protocol: 'https', hostname: 'cdn.glitch.com' },
      { protocol: 'https', hostname: 'scrapbook.hackclub.com' },
      { protocol: 'https', hostname: 'assets.hackclub.com' },
      { protocol: 'https', hostname: 'v5.airtableusercontent.com' },
      { protocol: 'https', hostname: 'hcb.hackclub.com' },
      { protocol: 'https', hostname: 'cdn.hackclub.com' },
      { protocol: 'https', hostname: 'hc-cdn.hel1.your-objectstorage.com' },
      { protocol: 'https', hostname: 'cdn.prod.website-files.com' },
      { protocol: 'https', hostname: 'cloud-*-hack-club-bot.vercel.app' },
      { protocol: 'https', hostname: 'cdn.hack.pet' },
      { protocol: 'https', hostname: 'cdn.hackclubber.dev' },
      { protocol: 'https', hostname: 'github.com' },
      { protocol: 'https', hostname: 'avatars1.githubusercontent.com' },
      { protocol: 'https', hostname: 'ca.slack-edge.com' },
      {
        protocol: 'https',
        hostname: 'scrapbook-into-the-redwoods.s3.us-east-1.amazonaws.com'
      },
      { protocol: 'https', hostname: 'cloud-5v0kfmsva.vercel.app' }
    ]
  },
  async redirects() {
    return [
      // These pages now live on hackclub.com. Redirect so search engines drop the old copies.
      {
        source: '/fiscal-sponsorship/about/',
        destination: 'https://hackclub.com/fiscal-sponsorship',
        permanent: true
      },
      {
        source: '/fiscal-sponsorship/:path*',
        destination: 'https://hackclub.com/fiscal-sponsorship/:path*',
        permanent: true
      },
      {
        source: '/bank/:path*',
        destination: '/hcb/:path*',
        permanent: true
      },
      {
        source: '/hcb/fiscal-sponsorship/',
        destination: '/fiscal-sponsorship/about/',
        permanent: false
      },
      {
        source: '/hcb/:path*',
        destination: '/fiscal-sponsorship/:path*',
        permanent: false
      },
      {
        source: '/fiscal-sponsorship/apply/',
        destination: 'https://hcb.hackclub.com/applications/new',
        permanent: false
      },
      { source: '/grant/', destination: '/hackathons/grant', permanent: false },
      {
        source: '/privacy/',
        destination: '/privacy-and-terms/',
        permanent: true
      },
      {
        source: '/sprig/',
        destination: 'https://sprig.hackclub.com',
        permanent: true
      },
      { source: '/start/', destination: '/', permanent: false },
      { source: '/repl/', destination: '/', permanent: true },
      { source: '/c9/', destination: '/deprecated/cloud9/', permanent: true },
      {
        source: '/cloud9_setup/',
        destination: '/deprecated/cloud9/',
        permanent: true
      },
      {
        source: '/redeem_tech_domain/',
        destination: '/deprecated/tech_domains/',
        permanent: true
      },
      {
        source: '/challenge/',
        destination: '/deprecated/challenge/',
        permanent: true
      },
      {
        source: '/slack_invite/',
        destination: 'https://slack.hackclub.com',
        permanent: true
      },
      {
        source: '/first/',
        destination: '/bank/first/',
        permanent: false
      },
      {
        source: '/bank/frc/',
        destination: '/bank/first/',
        permanent: false
      },
      {
        source: '/bank/ftc/',
        destination: '/bank/first/',
        permanent: false
      },
      {
        source: '/bank/fll/',
        destination: '/bank/first/',
        permanent: false
      },
      {
        source: '/wom/',
        destination: '/winter/',
        permanent: false
      },
      {
        source: '/workshops/slack/',
        destination: 'https://slack.hackclub.com',
        permanent: true
      },
      {
        source: '/community/',
        destination: 'https://slack.hackclub.com',
        permanent: true
      },
      { source: '/hack_camp/', destination: '/camp/', permanent: true },
      { source: '/branding/', destination: '/brand/', permanent: true },
      { source: '/ama/', destination: '/amas/', permanent: false },
      { source: '/geohot', destination: '/amas/geohot/', permanent: false },
      { source: '/sal', destination: '/amas/sal/', permanent: false },
      { source: '/vitalik', destination: '/amas/vitalik/', permanent: false },
      {
        source: '/open-source/',
        destination: '/opensource/',
        permanent: false
      },
      { source: '/coc/', destination: '/conduct/', permanent: true },
      {
        source: '/code_of_conduct/',
        destination: '/conduct/',
        permanent: true
      },
      {
        source: '/finder/',
        destination: 'https://finder.hackclub.com',
        permanent: true
      },
      {
        source: '/camp/',
        destination: 'https://camp.hackclub.com',
        permanent: true
      },
      {
        source: '/apply/',
        destination: 'https://apply.hackclub.com',
        permanent: true
      },
      {
        source: '/icons/',
        destination: 'https://icons.hackclub.com',
        permanent: true
      },
      {
        source: '/updates/',
        destination:
          'https://www.youtube.com/playlist?list=PLbNbddgD-XxEC5-_KQTye6nFPBLtI_mds',
        permanent: false
      },
      {
        source: '/workshops/',
        destination: 'https://workshops.hackclub.com/',
        permanent: false
      },
      {
        source: '/workshops/([a-z_]+)/',
        destination: 'https://workshops.hackclub.com/$1/',
        permanent: true
      },
      {
        source: '/daysofservice/',
        destination: 'https://daysofservice.hackclub.com',
        permanent: true
      },
      {
        source: '/blot/',
        destination: 'https://blot.hackclub.com',
        permanent: false
      },
      {
        source: '/donate',
        destination: '/philanthropy',
        permanent: false
      },
      {
        source: '/github',
        destination: 'https://github.com/hackclub',
        permanent: true
      },
      {
        source: '/nest',
        destination: 'https://hackclub.app',
        permanent: true
      },
      {
        source: '/security',
        destination: 'https://security.hackclub.com',
        permanent: true
      },
      {
        source: '/congressional-app-challenge',
        destination: 'https://finalist.hackclub.com',
        permanent: true
      },
      {
        source: '/hardware',
        destination: 'https://blueprint.hackclub.com',
        permanent: true
      },
      {
        source: '/slack',
        destination: 'https://slack.hackclub.com',
        permanent: true
      }
    ]
  },
  async rewrites() {
    return [
      {
        source: '/fiscal-sponsorship/mobile-app/',
        destination: '/fiscal-sponsorship/mobile/'
      },
      {
        source: '/clubs/leaders-letters',
        destination: 'https://leaders-letters.vercel.app/'
      },
      {
        source: '/letters',
        destination: 'https://leaders-letters.vercel.app/'
      },
      {
        source: '/clubs/leaders-letters/:path*',
        destination: 'https://leaders-letters.vercel.app/:path*'
      },
      {
        source: '/letter/:path*',
        destination: 'https://leaders-letters.vercel.app/letter/:path*'
      },
      {
        source: '/clubs/leaders-letters/_next/:path*',
        destination: 'https://leaders-letters.vercel.app/_next/:path*'
      },
      {
        source: '/workshops/_next/:path*',
        destination: 'https://workshops.hackclub.com/_next/:path*'
      },
      {
        source: '/summer/_next/:path*',
        destination: 'https://summer.hackclub.com/_next/:path*'
      },
      {
        source: '/sponsorship/',
        destination: '/content/sponsorship/'
      },
      {
        source: '/bin/beta',
        destination: '/bin/landing-new/'
      },
      {
        source: '/covid19/',
        destination: '/content/covid19/'
      },
      {
        source: '/it-admins/',
        destination: '/content/it-admins/'
      },
      {
        source: '/sunsetting-som/',
        destination: '/content/sunsetting-som/'
      },
      {
        source: '/banner/',
        destination: 'https://workshops.hackclub.com/banner/'
      },
      {
        source: '/conduct/',
        destination: 'https://workshops.hackclub.com/conduct/'
      },
      {
        source: '/privacy-and-terms/',
        destination: 'https://workshops.hackclub.com/privacy-and-terms/'
      },
      {
        source: '/safeguarding-policy/',
        destination: 'https://workshops.hackclub.com/safeguarding-policy/'
      },
      {
        source: '/workshop-bounty/',
        destination: 'https://workshops.hackclub.com/workshop-bounty/'
      },
      {
        source: '/vip-newsletters/',
        destination: 'https://workshops.hackclub.com/vip-newsletters/'
      },
      {
        source: '/vip-newsletters/(.*)',
        destination: 'https://workshops.hackclub.com/vip-newsletters/$1'
      },
      {
        source: '/newsletter/',
        destination: 'https://workshops.hackclub.com/newsletter/'
      },
      {
        source: '/newsletter/(.*)',
        destination: 'https://workshops.hackclub.com/newsletter/$1'
      },
      {
        source: '/transparency/may-2020/',
        destination: '/content/transparency/may-2020/'
      },
      {
        source: '/map/',
        destination: 'https://map.hackclub.dev/'
      },
      {
        source: '/map/(.*)',
        destination: 'https://map.hackclub.dev/$1'
      },
      {
        source: '/how-to-organize-a-hackathon',
        destination: 'https://expandables.hackclub.dev/organizing.html'
      },
      {
        source: '/how-to-organize-a-hackathon/style.css',
        destination: 'https://expandables.hackclub.dev/style.css'
      },
      {
        source: '/bin/',
        destination: '/bin/index.html'
      },
      {
        source: '/bin/:path*',
        destination: '/bin/:path*'
      },
      {
        source: '/bin/selector/',
        destination: '/bin/selector/index.html'
      },
      {
        source: '/arcade/:path+',
        destination: '/arcade'
      }
    ]
  },
  async headers() {
    return [
      {
        source: '/banners/(.*)',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }]
      },
      {
        source: '/fonts/(.*)',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }]
      },
      {
        source: '/api/(.+)',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, OPTIONS'
          },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' }
        ]
      },
      {
        source: '/api/bin/wokwi/(.+)',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, OPTIONS'
          },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' }
        ]
      },
      {
        source: '/api/onboard/svg/(.+)',
        headers: [
          {
            key: 'content-type',
            value: 'image/svg+xml'
          }
        ]
      }
    ]
  }
}

export default withMDX({ extension: /\.mdx?$/ })(nextConfig)
