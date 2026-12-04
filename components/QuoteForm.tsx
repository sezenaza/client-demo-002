"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  Phone,
} from "lucide-react";
import { SERVICE_SELECT_EVENT } from "@/lib/quote";
import { services, site } from "@/lib/site";

type Values = {
  name: string;
  phone: string;
  email: string;
  service: string;
  address: string;
  description: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const emptyValues: Values = {
  name: "",
  phone: "",
  email: "",
  service: "",
  address: "",
  description: "",
};

const fieldOrder: (keyof Values)[] = [
  "name",
  "phone",
  "email",
  "service",
  "address",
  "description",
];

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (values.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Enter a phone number with at least 10 digits.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.service) {
    errors.service = "Choose the service you need.";
  }

  if (values.address.trim().length < 4) {
    errors.address = "Enter the property address.";
  }

  return errors;
}

function buildMailto(values: Values) {
  const subject = `Roofing quote request — ${values.service} — ${values.name}`;
  const body = [
    "New quote request from the Canada Standard Roofing website",
    "",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Service required: ${values.service}`,
    `Property address: ${values.address}`,
    "",
    "Project description:",
    values.description.trim() || "(not provided)",
  ].join("\r\n");

  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 text-[12px] font-medium text-red-600"
    >
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function QuoteForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const service = (event as CustomEvent<string>).detail;
      if (!service) return;
      setSubmitted(false);
      setValues((current) => ({ ...current, service }));
      setErrors((current) => ({ ...current, service: undefined }));
    };

    window.addEventListener(SERVICE_SELECT_EVENT, onSelectService);
    return () =>
      window.removeEventListener(SERVICE_SELECT_EVENT, onSelectService);
  }, []);

  function update(field: keyof Values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalid) {
        const element = formRef.current?.querySelector<HTMLElement>(
          `#quote-${firstInvalid}`,
        );
        element?.focus();
      }
      return;
    }

    setErrors({});
    setMailtoHref(buildMailto(values));
    setSubmitted(true);
  }

  const inputProps = (field: keyof Values) => ({
    id: `quote-${field}`,
    name: field,
    value: values[field],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => update(field, event.target.value),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `quote-${field}-error` : undefined,
    className: `field ${errors[field] ? "field-error" : ""}`,
  });

  if (submitted) {
    const summary: [string, string][] = [
      ["Name", values.name],
      ["Phone", values.phone],
      ["Email", values.email],
      ["Service", values.service],
      ["Property", values.address],
      ["Details", values.description.trim() || "Not provided"],
    ];

    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col bg-white p-6 sm:p-8"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-copper/10 text-copper">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-[22px] font-bold tracking-tight text-navy">
          Your request is ready to send
        </h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-slateink">
          Nothing has been sent yet. This site has no server, so the button below
          opens your email app with everything filled in — press Send there to
          reach our office. If that does not work, call us and we will take the
          details over the phone.
        </p>

        <dl className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
          {summary.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[92px_1fr] gap-3 py-2.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slateink">
                {label}
              </dt>
              <dd className="break-words text-[13px] text-charcoal">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex flex-col gap-3">
          <a href={mailtoHref} className="btn-primary w-full">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open my email app
          </a>
          <a href={site.phone.href} className="btn-outline w-full">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {site.phone.display}
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-[12.5px] font-semibold text-slateink underline decoration-navy/20 underline-offset-4 transition-colors hover:text-navy"
          >
            Edit my request
          </button>
        </div>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-6 sm:p-8"
    >
      {hasErrors ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-[12.5px] font-medium text-red-700"
        >
          <AlertCircle className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
          Please check the highlighted fields below.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label
            htmlFor="quote-name"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/70"
          >
            Full name <span className="text-copper">*</span>
          </label>
          <input
            {...inputProps("name")}
            type="text"
            autoComplete="name"
            placeholder="e.g. Sarah Tremblay"
          />
          <ErrorText id="quote-name-error" message={errors.name} />
        </div>

        <div className="sm:col-span-1">
          <label
            htmlFor="quote-phone"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/70"
          >
            Phone number <span className="text-copper">*</span>
          </label>
          <input
            {...inputProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. 647-555-0134"
          />
          <ErrorText id="quote-phone-error" message={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-email"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/70"
          >
            Email <span className="text-copper">*</span>
          </label>
          <input
            {...inputProps("email")}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <ErrorText id="quote-email-error" message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-service"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/70"
          >
            Service required <span className="text-copper">*</span>
          </label>
          <div className="relative">
            <select
              {...inputProps("service")}
              className={`${inputProps("service").className} appearance-none pr-10`}
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Soffit & fascia">Soffit &amp; fascia</option>
              <option value="Siding installation">Siding installation</option>
              <option value="Not sure / something else">
                Not sure / something else
              </option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slateink"
              aria-hidden="true"
            />
          </div>
          <ErrorText id="quote-service-error" message={errors.service} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-address"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/70"
          >
            Property address <span className="text-copper">*</span>
          </label>
          <input
            {...inputProps("address")}
            type="text"
            autoComplete="street-address"
            placeholder="Street, city, postal code"
          />
          <ErrorText id="quote-address-error" message={errors.address} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-description"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/70"
          >
            Project description{" "}
            <span className="normal-case tracking-normal text-slateink/70">
              {"(optional)"}
            </span>
          </label>
          <textarea
            {...inputProps("description")}
            rows={4}
            maxLength={1200}
            placeholder="Roof age, leaks, damage, or what you would like quoted"
          />
          <p className="mt-1.5 text-right text-[11px] text-slateink/70">
            {values.description.length}/1200
          </p>
        </div>
      </div>

      <button type="submit" className="btn-primary mt-5 w-full py-4">
        Submit Request
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="mt-4 text-[11.5px] leading-relaxed text-slateink">
        After you submit, you get a prepared email to{" "}
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-navy underline decoration-copper/40 underline-offset-2 hover:text-copper"
        >
          {site.email}
        </a>{" "}
        to send yourself. Prefer to talk it through?{" "}
        <a
          href={site.phone.href}
          className="font-medium text-navy underline decoration-copper/40 underline-offset-2 hover:text-copper"
        >
          Call {site.phone.display}
        </a>
        .
      </p>
    </form>
  );
}
