import { Navigate } from "react-router-dom";
import { FORMS_OPEN } from "../config/constants";
import Section from "../components/site/Section";
import SiteForm from "../components/site/SiteForm";

const QUESTIONS = [
  { id: "name", label: "Full name", autoComplete: "name", max: 100, help: "Please tell us your full name." },
  { id: "email", label: "Email", type: "email", autoComplete: "email", max: 254, help: "Please tell us your email address." },
  { id: "place", label: "Country and city", max: 150, help: "Please tell us where you live." },
  { id: "helpWith", label: "What can you help with?", type: "several", options: ["Design", "Writing", "Planning", "Health", "Other"] },
  { id: "about", label: "Tell us a bit about what you do", type: "long", max: 3000 },
  { id: "time", label: "How much time do you have?", type: "choice", options: ["A few hours once", "A few hours a month", "A few hours a week"] },
  { id: "link", label: "Link to your work or LinkedIn (optional)", max: 300, optional: true },
  { id: "agreeKeep", label: "Ease & Bloom may keep my details to contact me.", type: "tick" },
];

export default function VolunteerForm() {
  if (!FORMS_OPEN) return <Navigate to="/get-involved" replace />;
  return (
    <Section look="soft" className="top">
      <div className="form-page">
        <p className="eyebrow">VOLUNTEER</p>
        <h1 className="t-lg">Volunteer with us</h1>
        <SiteForm
          path="volunteer"
          questions={QUESTIONS}
          button="Send"
          thanks="Thank you. We read every message and will email you."
          intro="It takes about two minutes. We ask for these details so we can match you with something you're good at. Only our team can read them."
        />
      </div>
    </Section>
  );
}
