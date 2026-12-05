"use client";

import { useEffect, useState } from "react";

type Option = { id: string; label: string };
type Text = {
  type: string;
  name: string;
  org: string;
  orgHint: string;
  email: string;
  message: string;
  submit: string;
  note: string;
  required: string;
  invalidEmail: string;
  opened: string;
};

/** Contact form. It sends nothing itself: on submit it opens the visitor's
 * email app with a pre-filled message to the contact address. */
export default function ContactForm({ to, options, text }: { to: string; options: Option[]; text: Text }) {
  const [type, setType] = useState(options[0].id);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("type");
    if (q && options.some((o) => o.id === q)) setType(q);
  }, [options]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const org = String(f.get("org") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (!name || !email || !message) {
      setError(text.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(text.invalidEmail);
      return;
    }
    setError("");
    const label = options.find((o) => o.id === type)?.label ?? type;
    const subject = `[Fujie Denko] ${label} — ${name}${org ? ` (${org})` : ""}`;
    const body = `${text.type}: ${label}\n${text.name}: ${name}\n${text.org}: ${org || "-"}\n${text.email}: ${email}\n\n${message}\n`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="fd-form" onSubmit={onSubmit} noValidate>
      <div className="fd-field">
        <label htmlFor="fd-f-type">{text.type}</label>
        <select id="fd-f-type" name="type" value={type} onChange={(e) => setType(e.target.value)}>
          {options.map((o) => (
            <option key={o.id} value={o.id}>{o.label}</option>
          ))}
        </select>
      </div>
      <div className="fd-field-row">
        <div className="fd-field">
          <label htmlFor="fd-f-name">{text.name} <span aria-hidden="true">*</span></label>
          <input id="fd-f-name" name="name" autoComplete="name" required aria-required="true" />
        </div>
        <div className="fd-field">
          <label htmlFor="fd-f-org">{text.org} <span className="fd-field-hint">{text.orgHint}</span></label>
          <input id="fd-f-org" name="org" autoComplete="organization" />
        </div>
      </div>
      <div className="fd-field">
        <label htmlFor="fd-f-email">{text.email} <span aria-hidden="true">*</span></label>
        <input id="fd-f-email" name="email" type="email" autoComplete="email" required aria-required="true" />
      </div>
      <div className="fd-field">
        <label htmlFor="fd-f-msg">{text.message} <span aria-hidden="true">*</span></label>
        <textarea id="fd-f-msg" name="message" rows={7} required aria-required="true" />
      </div>
      <p className="fd-form-err" role="alert">{error}</p>
      <button type="submit" className="fd-btn fd-btn-primary">{text.submit}</button>
      <p className="fd-form-note fd-mono">{opened ? text.opened : text.note}</p>
    </form>
  );
}
