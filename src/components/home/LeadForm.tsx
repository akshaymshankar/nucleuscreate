import { FormEvent, ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { form as options, contact } from "@/data/content";
import { LEAD_WEBHOOK_URL } from "@/lib/site";
import { btn } from "./ui";

// Short enquiry form for the final CTA. Submissions go to the leads sheet (Google Apps Script),
// then the visitor lands on /thank-you-page.

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  channel: z.string().trim().max(500).regex(/^\S+\.\S+$/, "Paste your channel link"),
  subscribers: z.string().min(1, "Choose one"),
  budget: z.string().min(1, "Choose one"),
  goals: z.string().trim().min(5, "Tell us a little about your goals").max(2000),
  heardFrom: z.string().min(1, "Choose one"),
});

type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", email: "", channel: "", subscribers: "", budget: "", goals: "", heardFrom: "" };

const input =
  "w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-white/60 focus:outline-none sm:text-[15px]";

function Field({ id, label, error, children, wide }: { id: string; label: string; error?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/80">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  );
}

function Select({ id, value, onChange, items }: { id: string; value: string; onChange: (v: string) => void; items: string[] }) {
  return (
    <select id={id} className={`${input} [&>option]:bg-neutral-900`} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Choose one</option>
      {items.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export default function LeadForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setSending(true);
    setFailed(false);
    const params = new URLSearchParams(window.location.search);
    const utms = Object.fromEntries(
      ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].map((k) => [k, params.get(k) || ""]),
    );
    const d = parsed.data;
    const payload = {
      ...d,
      // The sheet script only writes its original columns (Agency, Clients, Videos) for now.
      // These copies keep the answers visible there until the script is updated.
      agency: d.channel,
      clients: `${d.subscribers} subscribers. Budget: ${d.budget}. Heard from: ${d.heardFrom}`,
      videos: d.goals,
      ...utms,
      source: "YouTube growth enquiry (homepage)",
      requestedAt: new Date().toISOString(),
    };
    try {
      await fetch(LEAD_WEBHOOK_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(payload) });
      navigate("/thank-you-page");
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="f-name" label="Name" error={errors.name}>
        <input id="f-name" autoComplete="name" className={input} value={values.name} onChange={(e) => set("name")(e.target.value)} />
      </Field>
      <Field id="f-email" label="Email" error={errors.email}>
        <input id="f-email" type="email" autoComplete="email" className={input} value={values.email} onChange={(e) => set("email")(e.target.value)} />
      </Field>
      <Field id="f-channel" label="Channel link" error={errors.channel} wide>
        <input
          id="f-channel"
          inputMode="url"
          placeholder="youtube.com/@yourchannel"
          className={input}
          value={values.channel}
          onChange={(e) => set("channel")(e.target.value)}
        />
      </Field>
      <Field id="f-subs" label="Current subscribers" error={errors.subscribers}>
        <Select id="f-subs" value={values.subscribers} onChange={set("subscribers")} items={options.subscribers} />
      </Field>
      <Field id="f-budget" label="Monthly budget" error={errors.budget}>
        <Select id="f-budget" value={values.budget} onChange={set("budget")} items={options.budgets} />
      </Field>
      <Field id="f-goals" label="Your goals" error={errors.goals} wide>
        <textarea
          id="f-goals"
          rows={4}
          placeholder="What do you want YouTube to do for you?"
          className={`${input} resize-y`}
          value={values.goals}
          onChange={(e) => set("goals")(e.target.value)}
        />
      </Field>
      <Field id="f-heard" label="How did you hear about us?" error={errors.heardFrom} wide>
        <Select id="f-heard" value={values.heardFrom} onChange={set("heardFrom")} items={options.heardFrom} />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" disabled={sending} className={`${btn.light} w-full disabled:opacity-60`}>
          {sending ? "Sending..." : "Send"}
        </button>
        {failed && (
          <p className="mt-3 text-sm text-red-300">
            That didn't send. Please try again, or email{" "}
            <a className="underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
