import { useState } from "react";
import { CONTACT_EMAIL, FORMS_OPEN } from "../../config/constants";
import { looksLikeEmail, sendForm } from "../../services/forms";
import EmailButton from "./EmailButton";
import Field, { SpamTrap } from "./Field";

export default function NewsletterForm({ id }) {
  const [state, setState] = useState("ready"); // ready, sending, done
  const [fieldError, setFieldError] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.elements[id].value.trim();
    setError("");
    if (!looksLikeEmail(email)) {
      setFieldError("Please enter your full email address, like name@example.com.");
      form.elements[id].focus();
      return;
    }
    setFieldError("");
    setState("sending");
    const status = await sendForm("newsletter", { email, website: form.elements.website.value });
    if (status >= 200 && status < 300) {
      setState("done");
      return;
    }
    setState("ready");
    setError(
      status === 429
        ? "That's a few tries in a row. Please wait a while and try again."
        : `Sorry, that didn't go through. Please try again, or write to ${CONTACT_EMAIL}.`,
    );
  };

  if (!FORMS_OPEN) {
    return (
      <div className="col" style={{ gap: 12, width: "100%" }}>
        <EmailButton subject="Please add me to the newsletter" note="Free. One email a week. Ask by email:">
          Send me the next one
        </EmailButton>
      </div>
    );
  }
  if (state === "done") {
    return (
      <p className="done" role="status">
        Thank you. The next one will come to your email.
      </p>
    );
  }
  return (
    <form className="col" style={{ gap: 12, width: "100%" }} onSubmit={submit} noValidate>
      <div className="ml">
        <Field id={id} label="Your email" type="email" autoComplete="email" maxLength={254} error={fieldError} />
        <SpamTrap />
        <button className="b" type="submit" disabled={state === "sending"}>
          Send me the next one
        </button>
      </div>
      {error && (
        <p className="err" role="alert">
          {error}
        </p>
      )}
      <p className="note">Free. One email a week. Unsubscribe anytime.</p>
    </form>
  );
}
