import { useState } from "react";
import { CONTACT_EMAIL } from "../../config/constants";
import { looksLikeEmail, sendForm } from "../../services/forms";
import { ChoiceField, TickField } from "./ChoiceField";
import Field, { SpamTrap } from "./Field";

const DEFAULT_HELP = {
  choice: "Please choose one.",
  several: "Please choose at least one.",
  tick: "Please tick this box to go on.",
};

function problemWith({ type, optional, help }, answer) {
  if (!answer.length) return optional ? "" : help || DEFAULT_HELP[type] || "Please fill this in.";
  if (type === "email" && !looksLikeEmail(answer)) return "Please enter your full email address, like name@example.com.";
  return "";
}

/**
 * A form made from a list of questions: { id, label, type, options, optional, help, max }.
 * type: text (default), email, tel, long, choice, several or tick.
 * A question can have `stop: { answer, message }`: giving that answer hides the rest of the form behind the message.
 */
export default function SiteForm({ path, questions, button, thanks, note, intro }) {
  const [state, setState] = useState("ready"); // ready, sending, done
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [stopped, setStopped] = useState(false);

  const stopAt = questions.findIndex(({ stop }) => stop);

  const read = (form) => {
    const data = new FormData(form);
    return Object.fromEntries(
      questions.map(({ id, type }) => [id, type === "several" ? data.getAll(id) : (data.get(id) || "").trim()]),
    );
  };

  const checkStop = (e) => {
    const { id, stop } = questions[stopAt];
    setStopped(read(e.currentTarget)[id] === stop.answer);
  };

  const show = ({ id, label, type = "text", options, max = 200, autoComplete }) => {
    const shared = { id, label, error: errors[id] };
    if (type === "choice" || type === "several")
      return <ChoiceField key={id} {...shared} options={options} several={type === "several"} />;
    if (type === "tick") return <TickField key={id} {...shared} />;
    if (type === "long") return <Field key={id} {...shared} multiline maxLength={max} />;
    return <Field key={id} {...shared} type={type} maxLength={max} autoComplete={autoComplete} />;
  };

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (stopped) return;
    const answers = read(form);
    const missing = {};
    for (const question of questions) {
      const problem = problemWith(question, answers[question.id]);
      if (problem) missing[question.id] = problem;
    }
    setErrors(missing);
    setError("");
    const first = Object.keys(missing)[0];
    if (first) {
      form.querySelector(`[name="${first}"]`).focus();
      return;
    }
    setState("sending");
    const status = await sendForm(path, { ...answers, website: form.elements.website.value });
    if (status >= 200 && status < 300) {
      setState("done");
      return;
    }
    setState("ready");
    setError(
      status === 429
        ? "That's a few tries in a row. Please wait a while and try again."
        : `Sorry, your message didn't go through. Your answers are still here, so please try again, or write to ${CONTACT_EMAIL}.`,
    );
  };

  if (state === "done") {
    return (
      <div className="pt" role="status">
        <p className="done">{thanks}</p>
      </div>
    );
  }
  return (
    <form className="pt" onSubmit={submit} onChange={stopAt >= 0 ? checkStop : undefined} noValidate>
      {intro && <p className="note">{intro}</p>}
      {questions.slice(0, stopAt + 1).map(show)}
      {stopped && <div role="status">{questions[stopAt].stop.message}</div>}
      <div className="rest" hidden={stopped}>
        {questions.slice(stopAt + 1).map(show)}
        <SpamTrap />
        <button className="b" type="submit" disabled={state === "sending"}>
          {button}
        </button>
        {error && (
          <p className="err" role="alert">
            {error}
          </p>
        )}
        {note && <p className="note">{note}</p>}
      </div>
    </form>
  );
}
