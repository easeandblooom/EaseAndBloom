import { CONTACT_EMAIL } from "../../config/constants";

/** Opens an email to the team. Used where a form or the giving page isn't switched on yet. */
export default function EmailButton({ subject, note, className = "", children }) {
  return (
    <>
      <a className={`b ${className}`} href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}>
        {children}
      </a>
      <p className="note">
        {note} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </>
  );
}
