"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Alert, ArrowRight, Check } from "@/components/ui/Icons";
import { budgetOptions, contact, serviceOptions } from "@/data/site";
import {
  contactFieldLabels,
  emptyContactValues,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/data/contact-schema";

/**
 * Contact form.
 *
 * Validation runs on submit, then per field once a field has errored. The API
 * route reports whether the enquiry was actually delivered; when it was not,
 * the result panel says so and offers a pre-filled mailto: link.
 *
 * `?service=` pre-selects the service, so links from service pages carry over.
 */

type SubmitState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "error"; message: string }
  | { status: "done"; delivered: boolean; message: string; sent: ContactValues };

export function ContactForm() {
  const formId = useId();
  const requested = useSearchParams().get("service") ?? "";
  const [values, setValues] = useState<ContactValues>(() => ({
    ...emptyContactValues,
    service: (serviceOptions as readonly string[]).includes(requested) ? requested : "",
  }));
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [moreOpen, setMoreOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const fieldId = (field: ContactField) => `${formId}-${field}`;
  const errorId = (field: ContactField) => `${formId}-${field}-error`;

  function update(field: ContactField) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      if (errors[field]) {
        const fresh = validateContact(next);
        setErrors((previous) => ({ ...previous, [field]: fresh[field] }));
      }
    };
  }

  /** Shared props for every control. */
  const control = (field: ContactField) => ({
    id: fieldId(field),
    name: field,
    className: "input",
    value: values[field],
    onChange: update(field),
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? errorId(field) : undefined,
  });

  const fieldProps = (field: ContactField) => ({
    id: fieldId(field),
    errorId: errorId(field),
    label: contactFieldLabels[field],
    error: errors[field],
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0] as ContactField | undefined;
    if (firstInvalid) {
      if (found.phone || found.company || found.budget) setMoreOpen(true);
      // Wait a frame so a field inside the disclosure is focusable.
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(firstInvalid))}`)?.focus(),
      );
      return;
    }

    setState({ status: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data?.errors) setErrors(data.errors as ContactErrors);
        setState({
          status: "error",
          message: data?.message ?? "Something went wrong. Please try again.",
        });
        return;
      }

      setState({
        status: "done",
        delivered: Boolean(data.delivered),
        message: data.message,
        sent: values,
      });
      setValues(emptyContactValues);
    } catch {
      setState({
        status: "error",
        message: "We could not reach the server. Please check your connection and try again.",
      });
    }
  }

  if (state.status === "done") {
    return (
      <div role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-peach">
          <Check size={22} />
        </span>
        <h2 className="mt-5 text-3xl">
          {state.delivered ? "Thanks, we have your enquiry" : "One more step"}
        </h2>
        <p className="mt-3 text-ink-2">{state.message}</p>
        {!state.delivered ? (
          <p className="mt-3 text-ink-2">
            The button below opens your email app with everything you wrote already filled in.
          </p>
        ) : null}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {!state.delivered ? (
            <a href={fallbackMailto(state.sent)} className="btn btn-flame">
              Email {contact.email}
            </a>
          ) : null}
          <button type="button" onClick={() => setState({ status: "idle" })} className="btn btn-line">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const isSending = state.status === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field {...fieldProps("name")}>
          <input {...control("name")} type="text" autoComplete="name" required />
        </Field>
        <Field {...fieldProps("email")}>
          <input {...control("email")} type="email" autoComplete="email" required />
        </Field>
      </div>

      <Field {...fieldProps("service")} optional>
        <select {...control("service")}>
          <option value="">Select a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field {...fieldProps("details")}>
        <textarea
          {...control("details")}
          rows={5}
          placeholder="What are you building, and where do you need help?"
          required
        />
      </Field>

      <details
        open={moreOpen}
        onToggle={(event) => setMoreOpen(event.currentTarget.open)}
        className="rounded-2xl bg-fog px-5 py-3"
      >
        <summary className="min-h-8 font-bold">Add phone, company and budget (optional)</summary>
        <div className="grid gap-5 py-3 sm:grid-cols-2">
          <Field {...fieldProps("phone")}>
            <input {...control("phone")} type="tel" autoComplete="tel" />
          </Field>
          <Field {...fieldProps("company")}>
            <input {...control("company")} type="text" autoComplete="organization" />
          </Field>
          <div className="sm:col-span-2">
            <Field {...fieldProps("budget")}>
              <select {...control("budget")}>
                <option value="">Select a range</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>
      </details>

      <button type="submit" disabled={isSending} className="btn btn-flame w-full">
        {isSending ? "Sending…" : "Send enquiry"}
        <ArrowRight />
      </button>

      <p className="text-center text-[0.9375rem] text-ink-3">
        We reply within {contact.responseWindow}. Your details are used only to answer this enquiry.
      </p>

      <div aria-live="polite" className="empty:hidden">
        {state.status === "error" ? (
          <p className="flex items-start gap-3 rounded-2xl bg-peach p-4 font-semibold">
            <Alert className="mt-1 flex-none" />
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  id,
  errorId,
  error,
  optional = false,
  children,
}: {
  label: string;
  id: string;
  errorId: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}
        {optional ? <span className="font-normal text-ink-3"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p
          id={errorId}
          className="mt-1.5 flex items-center gap-2 text-[0.9375rem] font-semibold text-flame-ink"
        >
          <Alert size={15} className="flex-none" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Mail clients truncate long mailto URLs, so the body is capped. */
const MAILTO_BODY_MAX = 1400;

function fallbackMailto(values: ContactValues) {
  const lines = (Object.keys(contactFieldLabels) as ContactField[])
    .filter((field) => values[field].trim())
    .map((field) => `${contactFieldLabels[field]}: ${values[field].trim()}`)
    .join("\n");

  const body =
    lines.length > MAILTO_BODY_MAX
      ? `${lines.slice(0, MAILTO_BODY_MAX)}\n\n[Message truncated here — please paste the rest before sending.]`
      : lines;

  const subject = `Project enquiry${values.name.trim() ? ` — ${values.name.trim()}` : ""}`;

  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
