"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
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
    errors.email = "Please enter a valid email";
  if (!values.phone.trim()) errors.phone = "Contact number is required";
  else if (!/^\+?[\d\s()-]{7,15}$/.test(values.phone))
    errors.phone = "Please enter a valid contact number";
  if (!values.company.trim()) errors.company = "Company name is required";
  if (!values.candidates.trim())
    errors.candidates = "Number of candidates is required";
  else if (!(Number(values.candidates) > 0))
    errors.candidates = "Number of candidates must be greater than 0";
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
  const dialogRef = useRef<HTMLDivElement>(null);

  // Close on Escape and lock body scroll while open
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
      setStatus("success");
      setValues(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (!dialogRef.current?.contains(event.target as Node)) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquire-title"
    >
      <div
        ref={dialogRef}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 id="enquire-title" className="text-xl font-bold text-ink-900">
              Enquire <span className="text-brand-600">Now</span>
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              Tell us about your team and our advisors will reach out.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-2 text-ink-500 transition hover:bg-mist hover:text-ink-900"
            aria-label="Close this dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="mt-8 flex flex-col items-center gap-3 py-8 text-center">
            <CheckCircle2 className="h-14 w-14 text-green-500" strokeWidth={1.5} />
            <h3 className="text-lg font-bold text-ink-900">Enquiry received!</h3>
            <p className="max-w-xs text-sm text-ink-500">
              Thank you for your interest. Our team will get back to you within one
              business day.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Full Name"
              error={errors.name}
              value={values.name}
              onChange={setField("name")}
              placeholder="Enter your name"
            />
            <Field
              label="Work Email"
              type="email"
              error={errors.email}
              value={values.email}
              onChange={setField("email")}
              placeholder="you@company.com"
            />
            <Field
              label="Contact Number"
              type="tel"
              error={errors.phone}
              value={values.phone}
              onChange={setField("phone")}
              placeholder="+91 98765 43210"
            />
            <Field
              label="Company Name"
              error={errors.company}
              value={values.company}
              onChange={setField("company")}
              placeholder="Enter company name"
            />
            <Field
              label="No. of Candidates"
              type="number"
              error={errors.candidates}
              value={values.candidates}
              onChange={setField("candidates")}
              placeholder="Enter no. of candidates"
            />
            <Field
              label="Location"
              error={errors.location}
              value={values.location}
              onChange={setField("location")}
              placeholder="Eg: Gurgaon, Delhi, India"
            />
            <SelectField
              label="Course Domain"
              error={errors.courseDomain}
              value={values.courseDomain}
              onChange={setField("courseDomain")}
              options={COURSE_DOMAINS}
            />
            <SelectField
              label="Mode of Delivery"
              error={errors.deliveryMode}
              value={values.deliveryMode}
              onChange={setField("deliveryMode")}
              options={DELIVERY_MODES}
            />

            {status === "error" && (
              <p className="sm:col-span-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                Something went wrong while submitting. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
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
  `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-500/60 focus:ring-2 ${
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-red-100"
      : "border-ink-500/25 focus:border-brand-500 focus:ring-brand-100"
  }`;

function Field({ label, value, onChange, error, placeholder, type = "text" }: FieldProps) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-xs font-semibold text-ink-700">{label}</span>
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
      <span className="mb-1.5 block text-xs font-semibold text-ink-700">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClasses(Boolean(error))} ${value ? "" : "text-ink-500/60"}`}
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-ink-900">
            {option}
          </option>
        ))}
      </select>
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
