import { Link } from "react-router-dom";
import JoinButton from "../components/site/JoinButton";
import Section from "../components/site/Section";

export default function OurStory() {
  return (
    <>
      <Section look="soft" className="top" petals>
        <div className="t">
          <div className="col" style={{ gap: 24 }}>
            <p className="eyebrow">OUR STORY</p>
            <h1 className="t-hero">
              I was 17, and I thought I was <span className="grad">cursed.</span>
            </h1>
          </div>
          <img
            className="hp"
            src="/images/our-story-hero.jpg"
            alt="Two women laughing, seen through a heart made with hands"
            style={{ objectPosition: "50% 60%" }}
            fetchPriority="high"
          />
        </div>
      </Section>

      <Section look="plum" className="tall">
        <div className="col" style={{ gap: 36 }}>
          <p className="bg" style={{ maxWidth: 700 }}>
            I bled for weeks. I missed school, I lost weight, and I was afraid of my own body.
          </p>
          <h2 className="t-xl">
            And <span className="grad light">nobody</span> talked about it.
          </h2>
          <p className="bg" style={{ maxWidth: 700 }}>
            Not the doctors, not my teachers, not even my friends.
          </p>
        </div>
      </Section>

      <Section className="tall">
        <div className="t">
          <h2 className="t-xl">
            So I started <span className="grad">talking.</span>
          </h2>
          <div className="col" style={{ gap: 22 }}>
            <p className="bg">It began as a small WhatsApp community for women in Nigeria.</p>
            <p className="bg">
              Today it&apos;s an app, a podcast and a team that visits girls in their schools and communities.
            </p>
            <p className="bp" style={{ fontSize: 18, color: "var(--pink)", fontWeight: 700 }}>
              Didi, founder
            </p>
          </div>
        </div>
      </Section>

      <Section look="hot" className="call" petals>
        <div className="col mid" style={{ gap: 24 }}>
          <h2 className="t-xl">No woman should go through anything alone.</h2>
          <p className="bg">That includes you.</p>
          <div className="r mid" style={{ marginTop: 12 }}>
            <JoinButton className="ink" />
            <Link className="l" to="/impact">
              See our impact
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
