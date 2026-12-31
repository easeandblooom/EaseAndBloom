import { useState } from "react";
import { DONATION } from "../config/constants";
import EmailButton from "../components/site/EmailButton";
import Section from "../components/site/Section";

const CAN_GIVE_ONLINE = Boolean(DONATION.onceUrl || DONATION.monthlyUrl);

const PAYS_FOR = [
  ["Health talks and outreach", "Visits to schools and communities, with honest talks about the body and the mind."],
  ["The Big Sister Programme", "Mentors we've checked, for girls aged 13 to 18 who need someone safe to ask."],
  ["Our community", "Running the app and the podcast, and making sure the community stays safe."],
  ["Pads", "For girls who can't afford them every month."],
];

function GiveBox() {
  const [monthly, setMonthly] = useState(false);
  const { onceUrl, monthlyUrl } = DONATION;
  const canChoose = Boolean(onceUrl && monthlyUrl);

  return (
    <div style={{ width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 14 }}>
      {canChoose && (
        <div className="often" role="group" aria-label="How often">
          <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>
            Give once
          </button>
          <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>
            Give monthly
          </button>
        </div>
      )}
      {/* Paystack's page opens on "Weekly" and a link can't change that, so say it before she goes there */}
      {canChoose && (
        <div role="status">
          {monthly && (
            <p className="heads-up">
              On the next page, change <strong>Interval</strong> to <strong>Monthly</strong>. It starts on Weekly.
            </p>
          )}
        </div>
      )}
      {CAN_GIVE_ONLINE ? (
        <a className="b big" href={(canChoose && monthly) || !onceUrl ? monthlyUrl : onceUrl}>
          Donate
        </a>
      ) : (
        <EmailButton className="big" subject="I'd like to donate" note="Email us and we'll tell you how to give:">
          Donate
        </EmailButton>
      )}
    </div>
  );
}

export default function Donate() {
  return (
    <>
      <Section look="soft" className="top" petals style={{ paddingTop: 110 }}>
        <div className="col mid" style={{ gap: 28, maxWidth: 720, margin: "0 auto" }}>
          <h1 className="t-donate">
            Help us reach the next <span className="grad">100 girls and women</span>
          </h1>
          <p className="bp" style={{ fontSize: 21 }}>
            Your gift pays for health talks, mentoring for girls, pads and a safe place for women to talk.
          </p>
          <GiveBox />
          <p className="note">
            {CAN_GIVE_ONLINE && `Secure payment with ${DONATION.provider}. `}Ease &amp; Bloom is a non-profit
            registered in Nigeria.
          </p>
        </div>
      </Section>

      <Section>
        <div className="col" style={{ gap: 52 }}>
          <h2 className="t-md">What your gift pays for</h2>
          <div className="it four">
            {PAYS_FOR.map(([title, text]) => (
              <div key={title}>
                <h3 className="t-item">{title}</h3>
                <p className="bp">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
