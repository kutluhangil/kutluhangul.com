import { useState, type FormEvent } from "react";
import { Highlight } from "@/components/notebook/Highlight";
import { AVAILABLE_FOR_WORK, notebook, profile } from "@/data/content";

type Status = "idle" | "sending" | "sent" | "error";
type Field = "name" | "email" | "message";

const field =
  "w-full border-b border-nb-ink/40 bg-transparent py-3 text-base text-nb-ink outline-none transition-colors placeholder:text-nb-muted/60 focus:border-nb-ink disabled:opacity-60";

function check(values: Record<Field, string>): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name) errors.name = "Your name, please.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "That email doesn’t look right.";
  if (values.message.length < 10) errors.message = "A few more words, please.";
  return errors;
}

/** The contact form posts straight to Web3Forms; if that fails it points to the email address instead. */
export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      (["name", "email", "message"] as const).map((k) => [k, String(new FormData(form).get(k) ?? "").trim()]),
    ) as Record<Field, string>;
    const found = check(data);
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
      <p id={`c-${name}-error`} role="alert" className="mt-2 text-sm text-nb-stamp">
        {errors[name]}
      </p>
    );
  const described = (name: Field) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `c-${name}-error` } : {});

  return (
    <section id="contact" className="nb-sheet nb-page-gutter scroll-mt-4 pt-[clamp(72px,14svh,160px)]" aria-label="Contact">
      <div className="h-px bg-nb-rule" aria-hidden />
      <p className="nb-label mt-8">Contact · {AVAILABLE_FOR_WORK ? "open to work" : "heads down"}</p>
      <h2 className="mt-5 text-[clamp(2.4rem,1rem+5vw,6rem)] leading-[1] font-bold tracking-[-0.03em]">
        <Highlight>{notebook.contact.title}</Highlight>
      </h2>

      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="nb-body max-w-[34rem]">{notebook.contact.note}</p>
          <a
            href={`mailto:${profile.email}`}
            className="nb-focus mt-8 inline-block text-[clamp(1.1rem,0.8rem+1.2vw,1.9rem)] font-bold break-all underline decoration-nb-rule decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-nb-ink"
          >
            {profile.email}
          </a>
          <p className="mt-6 text-sm text-nb-muted">{profile.location}</p>
        </div>

        <form onSubmit={send} noValidate className="space-y-8" aria-label="Send a message">
          <div>
            <label htmlFor="c-name" className="nb-label">
              Your name
            </label>
            <input id="c-name" autoComplete="name" placeholder="Jane Doe" disabled={status === "sending"} className={field} name="name" {...described("name")} />
            {error("name")}
          </div>
          <div>
            <label htmlFor="c-email" className="nb-label">
              Email
            </label>
            <input id="c-email" type="email" autoComplete="email" placeholder="jane@company.com" disabled={status === "sending"} className={field} name="email" {...described("email")} />
            {error("email")}
          </div>
          <div>
            <label htmlFor="c-message" className="nb-label">
              Message
            </label>
            <textarea id="c-message" rows={4} placeholder="A role, a project, a question…" disabled={status === "sending"} className={`${field} resize-y`} name="message" {...described("message")} />
            {error("message")}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status === "sending"} className="nb-button nb-focus disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send the note"}
            </button>
            <p aria-live="polite" className="text-sm">
              {status === "sent" && <span className="text-nb-live">Thanks — it’s in my inbox. I’ll write back soon.</span>}
              {status === "error" && (
                <span className="text-nb-stamp">
                  That didn’t go through. Email me at{" "}
                  <a href={`mailto:${profile.email}`} className="nb-link">
                    {profile.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
