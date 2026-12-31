import { Link } from "react-router-dom";
import CountUp from "../components/site/CountUp";
import Section from "../components/site/Section";

const CHANGES = [
  [
    "She gets real answers",
    "With Community Minds Initiative, we sat down with young people in Kaduna and talked about periods and mental health in plain words.",
  ],
  [
    "She gets the care she needs",
    "With Euphoria Initiative, we took pads to girls in their classrooms, so a period doesn't have to mean a missed class.",
  ],
  ["She has people to talk to", "In our app, women can ask, rant and feel less alone, without using their names."],
];

export default function Impact() {
  return (
    <>
      <Section look="soft" className="top" petals style={{ paddingTop: 72 }}>
        <div className="t end">
          <div className="col" style={{ gap: 8 }}>
            <p className="eyebrow">OUR IMPACT</p>
            <h1 className="t-sm">
              <CountUp huge />
              girls and women reached so far
            </h1>
          </div>
          <div className="col" style={{ gap: 30 }}>
            <p className="bp" style={{ fontSize: 22, color: "var(--ink)" }}>
              Behind that number are girls who got pads, teenagers who got a straight answer about their bodies, and
              women who finally had someone to talk to.
            </p>
            <Link className="b" to="/donate">
              Donate
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <div className="col" style={{ gap: 56 }}>
          <img
            className="gp"
            src="/images/outreach-group.jpg"
            srcSet="/images/phone/outreach-group.jpg 1000w, /images/outreach-group.jpg 2080w"
            sizes="(max-width: 767px) 92vw, 1160px"
            alt="Schoolgirls holding up packs of pads outside their school, with the Euphoria Initiative team"
            loading="lazy"
          />
          <h2 className="t-lg">What changes for her</h2>
          <div className="it">
            {CHANGES.map(([title, text]) => (
              <div key={title}>
                <h3 className="t-item">{title}</h3>
                <p className="bp">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section look="soft">
        <div className="col" style={{ gap: 48 }}>
          <h2 className="t-sm">What we&apos;re working towards</h2>
          <div className="t start">
            <div className="col" style={{ gap: 16 }}>
              <p className="eyebrow">OUR VISION</p>
              <p className="bg">A world where no woman or girl ever feels alone, ashamed or unworthy.</p>
            </div>
            <div className="col" style={{ gap: 16 }}>
              <p className="eyebrow">OUR MISSION</p>
              <p className="bg">
                To end period shame, and to give every woman and girl a safe space to talk, knowledge she can trust and
                care when she needs it, so she never has to go through anything alone.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section look="hot" className="call" petals>
        <div className="col mid" style={{ gap: 36 }}>
          <h2 className="t-xl">Help us reach the next 100</h2>
          <div className="r mid">
            <Link className="b ink" to="/donate">
              Donate
            </Link>
            <Link className="l" to="/get-involved#partner">
              Partner with us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
