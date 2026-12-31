import SiteForm from "./SiteForm";

const QUESTIONS = [
  { id: "name", label: "Your name", autoComplete: "name", max: 100, help: "Please tell us your name." },
  { id: "organisation", label: "Your organisation", autoComplete: "organization", max: 150, help: "Please tell us your organisation's name." },
  { id: "email", label: "Your email", type: "email", autoComplete: "email", max: 254, help: "Please tell us your email address." },
  { id: "idea", label: "What do you have in mind?", type: "long", max: 3000, help: "Please tell us a little about what you have in mind." },
];

export default function PartnerForm() {
  return (
    <SiteForm
      path="partner"
      questions={QUESTIONS}
      button="Start a partnership"
      thanks="Thank you. We've got your message and will reply by email."
      note="Tell us who you are and what you have in mind. That's all we need to begin. We use these details only to reply to you."
    />
  );
}
