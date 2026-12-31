import { Link, Navigate } from "react-router-dom";
import { FORMS_OPEN } from "../config/constants";
import Section from "../components/site/Section";
import SiteForm from "../components/site/SiteForm";

const person = (n) => [
  { id: `contact${n}Name`, label: `Person ${n}: their name`, max: 100, help: "Please tell us their name." },
  { id: `contact${n}Knows`, label: `Person ${n}: how do they know you?`, max: 200, help: "Please tell us how they know you." },
  { id: `contact${n}Reach`, label: `Person ${n}: their email or phone`, max: 254, help: "Please tell us how to reach them." },
];

const UNDER_25 = (
  <p className="done">
    Thank you for wanting to help. Big Sisters need to be 25 or older, so we can&apos;t take your application yet. If
    you&apos;re 18 or over, we&apos;d love your help as a <Link to="/get-involved/volunteer">volunteer</Link>.
  </p>
);

const QUESTIONS = [
  { id: "name", label: "Full name", autoComplete: "name", max: 100, help: "Please tell us your full name." },
  { id: "email", label: "Email", type: "email", autoComplete: "email", max: 254, help: "Please tell us your email address." },
  { id: "phone", label: "Phone or WhatsApp", type: "tel", autoComplete: "tel", max: 40, help: "Please give us a number we can reach you on." },
  { id: "place", label: "Country and city", max: 150, help: "Please tell us where you live." },
  { id: "over25", label: "Are you 25 or older?", type: "choice", options: ["Yes", "No"], stop: { answer: "No", message: UNDER_25 } },
  { id: "work", label: "What do you do for work or study?", max: 300 },
  { id: "why", label: "Why do you want to be a Big Sister?", type: "long", max: 3000 },
  { id: "mentored", label: "Have you mentored or worked with young people before?", type: "choice", options: ["Yes", "No"] },
  { id: "mentoredMore", label: "If you'd like to, tell us more about that (optional)", type: "long", max: 2000, optional: true },
  { id: "helpWith", label: "What could you help a girl with?", type: "several", options: ["Periods and her body", "Confidence", "School", "Career", "Friendships", "Other"] },
  { id: "time", label: "How much time can you give?", type: "choice", options: ["1 hour a week", "2 hours a week", "2 hours a month"] },
  { id: "languages", label: "Which languages do you speak?", max: 200 },
  ...person(1),
  ...person(2),
  { id: "agreeChecks", label: "I agree to be checked before I start.", type: "tick" },
  {
    id: "agreeRules",
    type: "tick",
    label: (
      <>
        I agree to follow{" "}
        <Link to="/get-involved/big-sister-rules" target="_blank">
          Ease &amp; Bloom&apos;s rules for keeping girls safe
        </Link>
        .
      </>
    ),
  },
  { id: "agreeKeep", label: "Ease & Bloom may keep my details to handle this application.", type: "tick" },
];

export default function BigSisterForm() {
  if (!FORMS_OPEN) return <Navigate to="/get-involved" replace />;
  return (
    <Section look="soft" className="top">
      <div className="form-page">
        <p className="eyebrow">BE A BIG SISTER</p>
        <h1 className="t-lg">Apply as a Big Sister</h1>
        <SiteForm
          path="big-sister"
          questions={QUESTIONS}
          button="Send my application"
          thanks="Thank you. We read every application and will email you."
          intro="We ask for these details so we can get to know you and check every Big Sister before she starts. Only our team can read them. Please ask your two people before you share their details."
        />
      </div>
    </Section>
  );
}
