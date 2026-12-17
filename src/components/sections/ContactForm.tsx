"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/config/site";
import ContactIcon from "./ContactIcon";
import s from "./Finish.module.css";

type Name = "name" | "email" | "message";
const valid: Record<Name, (v: string) => boolean> = {
  name: (v) => v.trim().length > 0,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  message: (v) => v.trim().length > 0,
};

/**
 * The "Send a message" form. With a Web3Forms access key (`contact.form.web3formsKey`) it posts the message to
 * Web3Forms, which emails it to you with the visitor's address as reply-to; without one it opens the visitor's email
 * app with the message filled in. Either way the static site needs no backend.
 */
export default function ContactForm() {
  const F = site.contact.form;
  const [errors, setErrors] = useState<Partial<Record<Name, boolean>>>({});
  const [status, setStatus] = useState<{ text: string; tone: "ok" | "bad"; mailto?: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const read = (form: HTMLFormElement) => {
    const data = new FormData(form);
    return {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = read(form);
    const bad = (Object.keys(valid) as Name[]).filter((k) => !valid[k](values[k]));
    setErrors(Object.fromEntries(bad.map((k) => [k, true])));
    if (bad.length) {
      setStatus(null);
      form.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    if (new FormData(form).get("company")) return; // honeypot: a bot filled the hidden field

    const subject = F.subject.replace("{name}", values.name.trim());
    const mailto = () => {
      const body = `${values.message.trim()}\n\n${values.name.trim()} · ${values.email.trim()}`;
      return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };
    if (!F.web3formsKey && !F.formsubmitTo) {
      window.location.href = mailto();
      setStatus({ text: F.opening, tone: "ok" });
      return;
    }
    setBusy(true);
    setStatus({ text: F.sending, tone: "ok" });
    try {
      // Web3Forms (with a key) or FormSubmit.co (no key): both mail the message to the owner with the visitor's
      // address as reply-to, straight from the browser, so the static site needs no backend
      const json = { "Content-Type": "application/json", Accept: "application/json" };
      const res = await (F.web3formsKey
        ? fetch(F.endpoint, {
            method: "POST",
            headers: json,
            body: JSON.stringify({ access_key: F.web3formsKey, subject, from_name: F.fromName, ...values }),
          })
        : fetch(`https://formsubmit.co/ajax/${F.formsubmitTo}`, {
            method: "POST",
            headers: json,
            body: JSON.stringify({
              ...values,
              _replyto: values.email.trim(),
              _subject: subject,
              _template: "table",
              _captcha: "false",
              _honey: "",
            }),
          }));
      // both answer { success, message } (FormSubmit as the string "true"); only a success counts as sent
      const out = (await res.json().catch(() => null)) as { success?: boolean | string } | null;
      if (!res.ok || !(out?.success === true || out?.success === "true")) throw new Error(String(res.status));
      form.reset();
      setStatus({ text: F.sent, tone: "ok" });
    } catch {
      setStatus({ text: F.failed, tone: "bad", mailto: mailto() });
    } finally {
      setBusy(false);
    }
  };

  const clear = (name: Name, value: string) => {
    if (errors[name] && valid[name](value)) setErrors((e) => ({ ...e, [name]: false }));
  };
  const field = (name: Name, input: "input" | "textarea") => {
    const f = F.fields[name];
    const id = `contact-${name}`;
    const props = {
      id,
      name,
      placeholder: f.placeholder,
      required: true,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${id}-err` : undefined,
      onChange: (ev: { currentTarget: { value: string } }) => clear(name, ev.currentTarget.value),
    };
    return (
      <div className={s.field} data-error={errors[name] ? "" : undefined}>
        <label htmlFor={id}>
          {f.label} <i aria-hidden="true">*</i>
        </label>
        {input === "textarea" ? (
          <textarea {...props} rows={4} data-lenis-prevent="" />
        ) : (
          <input {...props} type={name === "email" ? "email" : "text"} autoComplete={name} />
        )}
        {errors[name] && (
          <span className={s.err} id={`${id}-err`}>
            ! {f.error}
          </span>
        )}
      </div>
    );
  };

  return (
    <form className={s.form} noValidate onSubmit={onSubmit}>
      {field("name", "input")}
      {field("email", "input")}
      {field("message", "textarea")}
      {/* honeypot: hidden from people, tempting to bots */}
      <input className={s.trap} type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={s.formFoot}>
        <p className={s.status} data-tone={status?.tone} role="status" aria-live="polite">
          {status?.text}
          {status?.mailto && (
            <>
              {" "}
              <a href={status.mailto} style={{ textDecoration: "underline" }}>
                {site.email}
              </a>
            </>
          )}
        </p>
        <button className={s.send} type="submit" disabled={busy}>
          <ContactIcon name="send" />
          {F.send}
        </button>
      </div>
    </form>
  );
}
