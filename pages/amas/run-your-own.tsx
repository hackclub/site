import Meta from '@hackclub/meta'
import Head from 'next/head'
import NextLink from 'next/link'
import ForceTheme from '../../components/force-theme'
import Nav from '../../components/nav'
import Footer from '../../components/footer'
import Wrap from '../../components/amas/styles'
import Kit from '../../components/amas/kit'
import { getAmas, hostCount, nameKey } from '../../lib/amas'

const SLACK_CHANNEL = 'https://hackclub.slack.com/archives/C03QPB0SU3V'

const Page = ({ guests, hosts }) => (
  <>
    <Meta
      as={Head}
      title="Run your own AMA"
      description="How Hack Club AMAs get made, and a cold email kit for inviting a guest yourself."
    />
    <ForceTheme theme="dark" />
    <Nav dark />
    <Wrap>
      <img className="ribbon ribbon-top" src="/amas/creature2.webp" alt="" />
      <section className="section how run-page">
        <div className="section-head">
          <p className="eyebrow">
            <NextLink href="/amas/">AMAs</NextLink> · Run your own
          </p>
          <h1>Anyone here can book the next one.</h1>
          <p className="section-sub">
            You don't need anyone's permission. Here's how they come together in{' '}
            <a href={SLACK_CHANNEL}>
              <b>#amas</b>
            </a>
            .
          </p>
        </div>
        <ol className="steps">
          <li>
            <span className="step-n">1</span>
            <h3>Float the name</h3>
            <p>Drop it in #amas and see who bites.</p>
          </li>
          <li>
            <span className="step-n">2</span>
            <h3>Count the hands</h3>
            <p>
              Guests ask how many people will show up. Reactions on your post
              are your number.
            </p>
          </li>
          <li>
            <span className="step-n">3</span>
            <h3>Send the cold email</h3>
            <p>
              Write it yourself, then let #amas tear it apart before you hit
              send.
            </p>
          </li>
          <li>
            <span className="step-n">4</span>
            <h3>Lock it in on Luma</h3>
            <p>
              Pick a time, make the Luma event, and it lands on the AMAs page
              with a countdown.
            </p>
          </li>
          <li>
            <span className="step-n">5</span>
            <h3>Go live</h3>
            <p>
              Zoom or a Slack huddle. Every question comes with a name and a
              city.{' '}
              {hosts > 0 && (
                <span>{hosts} different people have hosted one so far.</span>
              )}
            </p>
          </li>
        </ol>
        <Kit guests={guests} />
      </section>
      <img
        className="scene"
        src="/amas/footer-dark.webp"
        alt=""
        loading="lazy"
      />
    </Wrap>
    <Footer dark />
  </>
)

export default Page

export const getStaticProps = async () => {
  const { past } = await getAmas()
  const wanted = ['Sal Khan', 'Vitalik Buterin', 'Gwynne Shotwell']
  const known = wanted.filter(name =>
    past.some(a => nameKey(a.guest) === nameKey(name))
  )
  const guests =
    known.length === wanted.length
      ? known
      : past
          .filter(a => a.featured)
          .slice(0, 3)
          .map(a => a.guest)
  return { props: { guests, hosts: hostCount(past) }, revalidate: 300 }
}
