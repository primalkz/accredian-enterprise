"use client";

import { useEffect, useRef, useState } from "react";
import { COURSE_DOMAINS, DELIVERY_MODES } from "@/data/content";

type EnquireModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  candidates: string;
  location: string;
  courseDomain: string;
  deliveryMode: string;
};

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  candidates: "",
  location: "",
  courseDomain: "",
  deliveryMode: "",
};

function validate(values: FormValues): Partial<FormValues> {
  const errors: Partial<FormValues> = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email";
  if (!values.phone.trim()) errors.phone = "Contact number is required";
  else if (!/^\+?[\d\s()-]{7,15}$/.test(values.phone))
    errors.phone = "Enter a valid contact number";
  if (!values.company.trim()) errors.company = "Company name is required";
  if (!values.candidates.trim()) errors.candidates = "Number of candidates is required";
  else if (!(Number(values.candidates) > 0))
    errors.candidates = "Must be greater than 0";
  if (!values.location.trim()) errors.location = "Location is required";
  if (!values.courseDomain) errors.courseDomain = "Course domain is required";
  if (!values.deliveryMode) errors.deliveryMode = "Mode of delivery is required";
  return errors;
}

export default function EnquireModal({ isOpen, onClose }: EnquireModalProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const setField = (field: keyof FormValues) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, candidates: Number(values.candidates) }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      const data: { recommendation?: string | null } = await response
        .json()
        .catch(() => ({}));
      setRecommendation(data.recommendation ?? null);
      setStatus("success");
      setValues(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setErrors({});
    setRecommendation(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      onMouseDown={(event) => {
        if (!dialogRef.current?.contains(event.target as Node)) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquire-title"
    >
      <div
        ref={dialogRef}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[10px] border border-rule bg-paper shadow-[0_16px_48px_oklch(24%_0.02_258/0.18)]"
      >
        <div className="flex items-start justify-between border-b border-rule px-6 py-5">
          <div>
            <p className="tag text-accent">Enquiry</p>
            <h2
              id="enquire-title"
              className="mt-1 font-display text-xl font-semibold tracking-tight text-ink"
            >
              Speak with our advisor
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="grid h-9 w-9 place-items-center rounded-md border border-rule text-lg text-muted transition-colors duration-200 hover:border-accent hover:text-ink"
            aria-label="Close this dialog"
          >
            ×
          </button>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-start gap-3 px-6 py-10">
            <p className="tag rounded border border-rule px-2 py-1 text-ok">
              201 · received
            </p>
            <h3 className="font-display text-lg font-semibold text-ink">
              Enquiry received.
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Thank you for your interest. Our team will get back to you within
              one business day.
            </p>
            {recommendation && (
              <div className="mt-2 w-full rounded-lg border border-rule bg-paper-2/60 p-4">
                <p className="tag text-accent">Advisor note · AI-assisted</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  {recommendation}
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="mt-3 h-10 rounded-md bg-accent px-6 text-sm font-medium text-accent-ink transition-colors duration-200 hover:bg-accent-deep"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-x-4 gap-y-4 px-6 py-6 sm:grid-cols-2"
          >
            <Field
              label="Full name"
              error={errors.name}
              value={values.name}
              onChange={setField("name")}
              placeholder="Your name"
            />
            <Field
              label="Work email"
              type="email"
              error={errors.email}
              value={values.email}
              onChange={setField("email")}
              placeholder="you@company.com"
            />
            <Field
              label="Contact number"
              type="tel"
              error={errors.phone}
              value={values.phone}
              onChange={setField("phone")}
              placeholder="+91 98765 43210"
            />
            <Field
              label="Company"
              error={errors.company}
              value={values.company}
              onChange={setField("company")}
              placeholder="Company name"
            />
            <Field
              label="No. of candidates"
              type="number"
              error={errors.candidates}
              value={values.candidates}
              onChange={setField("candidates")}
              placeholder="e.g. 25"
            />
            <Field
              label="Location"
              error={errors.location}
              value={values.location}
              onChange={setField("location")}
              placeholder="Eg: Gurgaon, Delhi, India"
            />
            <SelectField
              label="Course domain"
              error={errors.courseDomain}
              value={values.courseDomain}
              onChange={setField("courseDomain")}
              options={COURSE_DOMAINS}
            />
            <SelectField
              label="Mode of delivery"
              error={errors.deliveryMode}
              value={values.deliveryMode}
              onChange={setField("deliveryMode")}
              options={DELIVERY_MODES}
            />

            {status === "error" && (
              <p className="sm:col-span-2 border-l-2 border-red-500 bg-paper-2 px-4 py-3 text-sm text-ink-2">
                We couldn&rsquo;t submit your enquiry. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="sm:col-span-2 mt-1 h-11 rounded-md bg-accent text-sm font-medium text-accent-ink transition-colors duration-200 hover:bg-accent-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? "Submitting…" : "Submit enquiry"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
};

const inputClasses = (hasError: boolean) =>
  `h-10 w-full rounded-md border bg-paper px-3 text-sm text-ink outline-none transition-colors duration-200 placeholder:text-muted/70 focus:border-accent ${
    hasError ? "border-red-400" : "border-rule"
  }`;

function Field({ label, value, onChange, error, placeholder, type = "text" }: FieldProps) {
  return (
    <label className="block text-left">
      <span className="tag mb-1.5 block text-muted">{label}</span>
      <input
        type={type}
        value={value}
        min={type === "number" ? 1 : undefined}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClasses(Boolean(error))}
      />
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

type SelectFieldProps = Omit<FieldProps, "placeholder" | "type"> & {
  options: readonly string[];
};

function SelectField({ label, value, onChange, error, options }: SelectFieldProps) {
  return (
    <label className="block text-left">
      <span className="tag mb-1.5 block text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClasses(Boolean(error))} ${value ? "" : "text-muted/70"}`}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-ink">
            {option}
          </option>
        ))}
      </select>
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
