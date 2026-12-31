import { Link } from "react-router-dom";
import { FORMS_OPEN } from "../config/constants";
import EmailButton from "../components/site/EmailButton";
import PartnerForm from "../components/site/PartnerForm";
import Section from "../components/site/Section";

const PARTNER_WAYS = [
  ["Fund a programme", "Support the Big Sister Programme, a health talk or an outreach."],
  ["Go on an outreach with us", "Reach girls in schools and communities together."],
  ["Bring your experts", "Give women a doctor, a therapist or a career coach they can ask anything."],
  ["Support the podcast or the app", "Help more women find a place to talk."],
  ["Bring your own idea", "We'd love to hear it."],
];

export default function GetInvolved() {
  return (
    <>
      <Section look="soft" className="top" petals style={{ paddingTop: 72, paddingBottom: 96 }}>
        <div className="col" style={{ gap: 36 }}>
          <h1 className="t-hero" style={{ maxWidth: 900 }}>
            There&apos;s more than one way <span className="grad">to help</span>
          </h1>
          <nav className="jl" aria-label="On this page">
            <a href="#big-sister">Be a Big Sister</a>
            <a href="#volunteer">Volunteer</a>
            <a href="#partner">Partner with us</a>
          </nav>
        </div>
      </Section>

      <Section>
        <div className="t start">
          <div className="col" id="big-sister" style={{ gap: 20 }}>
            <p className="eyebrow">BE A BIG SISTER</p>
            <h2 className="t-md2">Be who you needed when you were younger</h2>
            <p className="bp" style={{ color: "var(--ink)", maxWidth: 500 }}>
              If you&apos;re 25 or older, you can guide a girl aged 13 to 18 as she figures out her body, her confidence
              and what comes next. It all happens online.
            </p>
            {FORMS_OPEN ? (
              <Link className="b" to="/get-involved/big-sister">
                Apply as a Big Sister
              </Link>
            ) : (
              <EmailButton subject="I'd like to be a Big Sister" note="Email us and we'll tell you what happens next:">
                Apply as a Big Sister
              </EmailButton>
            )}
            <Link className="l" to="/get-involved/big-sister-rules">
              Read our rules for keeping girls safe
            </Link>
            <p className="note">We check every Big Sister before she starts.</p>
          </div>
          <div className="col" id="volunteer" style={{ gap: 20 }}>
            <p className="eyebrow">VOLUNTEER</p>
            <h2 className="t-md2">Give a few hours of what you&apos;re good at</h2>
            <p className="bp" style={{ color: "var(--ink)", maxWidth: 500 }}>
              We need help with design, writing, planning and health. Tell us what you do and how much time you have.
            </p>
            {FORMS_OPEN ? (
              <Link className="b" to="/get-involved/volunteer">
                Volunteer
              </Link>
            ) : (
              <EmailButton subject="I'd like to volunteer" note="Tell us by email:">
                Volunteer
              </EmailButton>
            )}
          </div>
        </div>
      </Section>

      <Section look="berry" id="partner">
        <div className="t start">
          <div className="col" style={{ gap: 24 }}>
            <p className="eyebrow">PARTNER WITH US</p>
            <h2 className="t-lg">Put your name behind something women really need</h2>
            <p className="bp">
              You have the experts, the funding or the reach. We have women who talk to us about their health, their
              minds and their work. Together, we can do something that really helps them.
            </p>
            <div className="ways">
              {PARTNER_WAYS.map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
          {FORMS_OPEN ? (
            <PartnerForm />
          ) : (
            <div className="pt">
              <h3 className="t-item">Tell us who you are and what you have in mind</h3>
              <EmailButton subject="Partner with Ease & Bloom" note="That's all we need to begin:">
                Start a partnership
              </EmailButton>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
