import { Link } from "react-router-dom";
import { PODCAST_LINKS } from "../config/constants";
import CountUp from "../components/site/CountUp";
import JoinButton from "../components/site/JoinButton";
import NewsletterForm from "../components/site/NewsletterForm";
import Section from "../components/site/Section";

const TOPICS = ["Periods", "Mental health", "Rant Room", "Love life", "Career", "Pregnancy", "Motherhood"];

const WAYS_TO_HELP = [
  ["Be a Big Sister", "Guide a girl aged 13 to 18, online.", "/get-involved#big-sister"],
  ["Partner with us", "Plan a talk, an outreach or a programme with us.", "/get-involved#partner"],
  ["Volunteer", "Give a skill or a few hours.", "/get-involved#volunteer"],
];

export default function HomePage() {
  return (
    <>
      <Section look="soft" className="top" petals>
        <div className="t">
          <div className="col" style={{ gap: 28 }}>
            <h1 className="t-hero">
              A safe community <span className="grad">for women</span>
            </h1>
            <p className="bp" style={{ fontSize: 21 }}>
              Talk about the painful periods, the bad days and the things you haven&apos;t told anyone, with women who
              understand.
            </p>
            <div className="r">
              <JoinButton />
              <Link className="l" to="/#podcast">
                Listen to the podcast
              </Link>
            </div>
          </div>
          <img
            className="hp hero-friends"
            src="/images/home-hero-friends.jpg"
            srcSet="/images/phone/home-hero-friends.jpg 1000w, /images/home-hero-friends.jpg 1333w"
            sizes="(max-width: 767px) 92vw, 560px"
            alt="Two women sitting close together with their hands linked, smiling at each other"
            fetchPriority="high"
          />
        </div>
      </Section>

      <Section className="ap">
        <div className="t">
          <div className="pw">
            <div className="ph">
              <div className="scr" role="img" aria-label="The Ease & Bloom app on a phone, showing the feed with the welcome post">
                <img className="fd" src="/images/app-feed-body.jpg" alt="" loading="lazy" />
                <img className="fh" src="/images/app-feed-header.jpg" alt="" loading="lazy" />
                <img className="fn" src="/images/app-feed-nav.png" alt="" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="col" style={{ gap: 26 }}>
            <h2 className="t-lg">Ask what you can&apos;t ask anywhere else</h2>
            <p className="bp">
              Post a question, a rant or some good news, and read what other women are going through. You can do it
              without your name.
            </p>
            <ul className="tg" aria-label="Topics in the app">
              {TOPICS.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <div className="col" style={{ gap: 12, width: "100%" }}>
              <JoinButton />
              <p className="note">Opens in your browser. Nothing to download.</p>
            </div>
            {/* The design's "Under 18? Ask a question" box goes here once Didi has chosen who answers
                and has a plan for a girl who writes that she is in danger. */}
          </div>
        </div>
      </Section>

      <Section look="plum" className="tall" petals>
        <div className="col mid" style={{ gap: 26 }}>
          <h2 className="t-quote">
            “I was 17, and I thought I was <span className="grad light">cursed.</span>”
          </h2>
          <p className="bp" style={{ fontSize: 18, color: "#EBD9E6" }}>
            Didi, founder
          </p>
          <Link className="l" to="/our-story">
            Read what happened next
          </Link>
        </div>
      </Section>

      <Section look="soft">
        <div className="t">
          <div className="col" style={{ gap: 6 }}>
            <h2 className="t-sm">
              <CountUp />
              girls and women reached so far
            </h2>
            <p className="bp" style={{ marginTop: 14, fontSize: 20 }}>
              Some got pads. Some got honest answers about their bodies. Some finally had someone to talk to.
            </p>
            <div className="r" style={{ marginTop: 22 }}>
              <Link className="b" to="/donate">
                Donate to reach more
              </Link>
              <Link className="l" to="/impact">
                See our impact
              </Link>
            </div>
          </div>
          <div>
            <img
              className="hp square tilt"
              src="/images/outreach-classroom.webp"
              srcSet="/images/phone/outreach-classroom.jpg 1000w, /images/outreach-classroom.webp 1107w"
              sizes="(max-width: 767px) 92vw, 560px"
              alt="Schoolgirls clapping in their classroom, with packs of pads on the desks"
              style={{ objectPosition: "50% 72%" }}
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      <Section look="berry" id="podcast">
        <div className="t">
          <div className="col" style={{ gap: 24 }}>
            <p className="eyebrow">THE EASE &amp; BLOOM POD</p>
            <h2 className="t-lg">Hear another woman say it first</h2>
            <p className="bp">
              Every Saturday, Didi and her guests talk honestly about periods, wellness, career and real life. Put it on
              while you cook, clean or commute, and feel a little less alone.
            </p>
            <div className="col" style={{ gap: 12, width: "100%" }}>
              <p className="note">Listen on</p>
              <div className="pl">
                <a href={PODCAST_LINKS.spotify}>Spotify</a>
                <a href={PODCAST_LINKS.apple}>Apple Podcasts</a>
                <a href={PODCAST_LINKS.youtube}>YouTube</a>
              </div>
            </div>
          </div>
          <div className="pf">
            <div className="bob">
              <img
                className="cov"
                src="/images/podcast-cover.jpg"
                srcSet="/images/phone/podcast-cover.jpg 600w, /images/podcast-cover.jpg 900w"
                sizes="(max-width: 767px) 180px, 440px"
                alt="The Ease & Bloom Pod cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="t start">
          <h2 className="t-lg">You can help too</h2>
          <div className="rows">
            {WAYS_TO_HELP.map(([title, text, to]) => (
              <Link key={to} className="rw" to={to}>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section look="soft">
        <div className="t">
          <div className="nl">
            <img
              className="tilt"
              src="/images/letters.jpg"
              srcSet="/images/phone/letters.jpg 1000w, /images/letters.jpg 1500w"
              sizes="(max-width: 767px) 92vw, 560px"
              alt="Pink letters tied with a ribbon beside an open envelope and a pen"
              loading="lazy"
            />
          </div>
          <div className="col" style={{ gap: 22 }}>
            <h2 className="t-lg">The things nobody told us about being a woman</h2>
            <p className="bp">
              Once a week, we take one thing women whisper about, like painful periods, burnout or starting over, and
              talk about it properly. It&apos;s short, and you&apos;ll finish it knowing something you can use.
            </p>
            <NewsletterForm id="home-email" />
          </div>
        </div>
      </Section>
    </>
  );
}
