import { useState, type FormEvent } from "react";
import { BlackHole } from "@/components/site/BlackHole";
import { useTheme } from "@/components/theme";
import type { Content } from "@/data/content.en";
import { profile } from "@/data/profile";
import { Rich, useContent } from "@/lib/i18n";

type Status = "idle" | "sending" | "sent" | "error";
type Field = "name" | "email" | "message";

function check(values: Record<Field, string>, text: Content["contact"]): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name) errors.name = text.needName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = text.needEmail;
  if (values.message.length < 10) errors.message = text.needMessage;
  return errors;
}

/** The contact form posts straight to Web3Forms; if that fails it points to the email address instead. */
export function ContactSection() {
  const dark = useTheme() === "dark";
  const text = useContent().contact;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      (["name", "email", "message"] as const).map((k) => [k, String(new FormData(form).get(k) ?? "").trim()]),
    ) as Record<Field, string>;
    const found = check(data, text);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!accessKey) return setStatus("error");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio İletişim Formu: ${data.name}`,
          from_name: data.name,
          email: data.email,
          message: data.message,
        }),
      });
      const result = (await res.json()) as { success?: boolean };
      if (!result.success) throw new Error("not sent");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const error = (name: Field) =>
    errors[name] && (
      <p id={`c-${name}-error`} role="alert" className="mt-2 text-sm text-site-alert">
        {errors[name]}
      </p>
    );
  const described = (name: Field) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `c-${name}-error` } : {});

  const input = (name: Field, label: string, props: { type?: string; autoComplete?: string }) => (
    <div>
      <label htmlFor={`c-${name}`} className="text-[15px] font-medium">
        {label}
      </label>
      {name === "message" ? (
        <textarea id="c-message" name="message" rows={4} disabled={status === "sending"} className="contact-field resize-y" {...described(name)} />
      ) : (
        <input id={`c-${name}`} name={name} disabled={status === "sending"} className="contact-field" {...props} {...described(name)} />
      )}
      {error(name)}
    </div>
  );

  return (
    <section id="contact" className="contact" data-solid="box" aria-labelledby="contact-title">
      {dark && (
        <div className="contact-art" aria-hidden>
          <BlackHole />
        </div>
      )}
      <div className="contact-copy">
        <h2 id="contact-title" className="site-h2">
          <Rich text={text.title} />
        </h2>
        <p className="site-lead mt-4 max-w-[28rem] text-site-ink/80">{text.intro}</p>
        <a href={`mailto:${profile.email}`} className="mt-6 inline-block text-lg font-semibold break-all underline decoration-2 underline-offset-[6px] hover:decoration-site-accent">
          {profile.email}
        </a>
      </div>
      <form onSubmit={send} noValidate className="site-card contact-form" aria-label={text.form}>
        <div className="grid gap-5 sm:grid-cols-2">
          {input("name", text.name, { autoComplete: "name" })}
          {input("email", text.email, { type: "email", autoComplete: "email" })}
        </div>
        {input("message", text.message, {})}
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={status === "sending"} className="btn btn-solid">
            {status === "sending" ? text.sending : text.send}
          </button>
          <p aria-live="polite" className="text-[15px]">
            {status === "sent" && <span className="text-site-live">{text.sent}</span>}
            {status === "error" && <span className="text-site-alert">{text.failed}</span>}
          </p>
        </div>
      </form>
    </section>
  );
}
