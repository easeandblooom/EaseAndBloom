/** A labelled answer box with its own help message when something is missing. */
export default function Field({ id, label, error, multiline = false, ...rest }) {
  const Box = multiline ? "textarea" : "input";
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Box
        id={id}
        name={id}
        rows={multiline ? 4 : undefined}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && (
        <p className="err" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden from people. Spam robots fill it in, and the server then ignores the message. */
export function SpamTrap() {
  return (
    <div className="trap" aria-hidden="true">
      <label>
        Leave this empty
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
