import { type FormEvent, useState } from "react";

export default function ContactForm({ rows = 4, requirePurpose = false }: { rows?: number; requirePurpose?: boolean }) {
  const [draft, setDraft] = useState("");
  const prepare = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("purpose") || "Engineering enquiry");
    const body = String(data.get("message")) + "\n\n" + data.get("name") + "\n" + data.get("email");
    setDraft("mailto:shayanmuqeet@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
  };

  return (
    <form className="contact-form" onSubmit={prepare} onInput={() => { if (draft) setDraft(""); }}>
      <div className="field-row">
        <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label>Email<input name="email" required autoComplete="email" type="email" placeholder="you@company.com" /></label>
      </div>
      <label>Purpose of contact
        <select name="purpose" defaultValue="" required={requirePurpose}>
          <option value="" disabled>Select an enquiry</option>
          <option>Engineering opportunity</option>
          <option>Project collaboration</option>
          <option>Technical conversation</option>
        </select>
      </label>
      <label>Message<textarea name="message" required rows={rows} placeholder="Tell me a little about what you’re building…" /></label>
      <button className="button button-primary" type="submit" data-aether-ripple>
        {draft ? "Draft prepared" : "Prepare enquiry"} <span aria-hidden="true">→</span>
      </button>
      {draft && (
        <p className="form-note draft-feedback" role="status">
          Your draft is ready to send from your email app. <a href={draft}>Open email draft ↗</a>
        </p>
      )}
    </form>
  );
}
