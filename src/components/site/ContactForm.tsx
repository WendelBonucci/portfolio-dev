"use client";
import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { contactSchema } from "@/lib/contact";
import type { Locale } from "@/data/profile";

export default function ContactForm({ locale, serverMode }: { locale: Locale; serverMode: boolean }) {
  const pt = locale === "pt";
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = contactSchema.safeParse(data);
    setStatus(null); setErrors({});
    if (!parsed.success) {
      const next: Record<string, string> = {};
      const messages = { name: pt ? "Informe de 3 a 100 caracteres." : "Enter 3–100 characters.", email: pt ? "Informe um e-mail válido." : "Enter a valid email.", message: pt ? "Informe de 10 a 3.000 caracteres." : "Enter 10–3,000 characters." };
      for (const issue of parsed.error.issues) { const key = String(issue.path[0]); if (key in messages) next[key] = messages[key as keyof typeof messages]; }
      setErrors(next); return;
    }
    if (parsed.data.website) { setStatus({ ok: false, message: pt ? "Não foi possível enviar." : "Could not send." }); return; }
    setBusy(true);
    try {
      if (serverMode) {
        const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
        if (!response.ok) throw new Error("Contact request failed");
      } else {
        const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID, template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
        if (!service || !template || !publicKey) throw new Error("Missing configuration");
        const { name, email, message } = parsed.data;
        await emailjs.send(service, template, { name, email, message }, { publicKey, blockHeadless: true, limitRate: { id: "portfolio-contact", throttle: 15000 } });
      }
      form.reset(); setStatus({ ok: true, message: pt ? "Mensagem enviada com sucesso." : "Message sent successfully." });
    } catch { setStatus({ ok: false, message: pt ? "Não foi possível enviar. Tente novamente ou entre em contato pelo LinkedIn." : "Could not send. Please try again or contact me on LinkedIn." }); }
    finally { setBusy(false); }
  }
  const fields = [{ name: "name", label: pt ? "Nome" : "Name", type: "text", max: 100, autoComplete: "name" }, { name: "email", label: "E-mail", type: "email", max: 254, autoComplete: "email" }];
  return <form onSubmit={submit} className="panel p-6 sm:p-8 space-y-5">
    {fields.map((f) => <div key={f.name}><label htmlFor={f.name} className="mb-2 block text-sm font-semibold">{f.label}</label><input id={f.name} name={f.name} type={f.type} maxLength={f.max} autoComplete={f.autoComplete} required aria-invalid={!!errors[f.name]} aria-describedby={errors[f.name] ? f.name + "-error" : undefined} className="field"/>{errors[f.name] && <p id={f.name + "-error"} className="mt-2 text-sm text-red-300">{errors[f.name]}</p>}</div>)}
    <div><label htmlFor="message" className="mb-2 block text-sm font-semibold">{pt ? "Mensagem" : "Message"}</label><textarea id="message" name="message" rows={6} required maxLength={3000} minLength={10} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className="field resize-y"/>{errors.message && <p id="message-error" className="mt-2 text-sm text-red-300">{errors.message}</p>}</div>
    <div className="hidden" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
    <button disabled={busy} type="submit" className="btn btn-primary w-full disabled:opacity-60">{busy ? (pt ? "Enviando..." : "Sending...") : (pt ? "Enviar mensagem" : "Send message")} ↗</button>
    <p aria-live="polite" role="status" className={status?.ok ? "text-sm text-accent" : "text-sm text-red-300"}>{status?.message}</p>
  </form>;
}
