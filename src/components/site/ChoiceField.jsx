/** A question answered by picking: one option ("radio") or several ("checkbox"). */
export function ChoiceField({ id, label, options, several = false, error }) {
  return (
    <fieldset className="field" aria-describedby={error ? `${id}-error` : undefined}>
      <legend>{label}</legend>
      <div className="opts">
        {options.map((option) => (
          <label key={option} className="opt">
            <input type={several ? "checkbox" : "radio"} name={id} value={option} />
            {option}
          </label>
        ))}
      </div>
      {error && (
        <p className="err" id={`${id}-error`}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** One thing she must agree to. */
export function TickField({ id, label, error }) {
  return (
    <div className="field">
      <label className="opt tick">
        <input
          type="checkbox"
          name={id}
          value="Yes"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p className="err" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
