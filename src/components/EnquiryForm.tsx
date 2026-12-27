"use client";

import { useState } from "react";
import { Mail, MessageCircle, AlertCircle, ExternalLink } from "lucide-react";
import { company, contactForm } from "@/content/site-content";

interface FormState {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  companyName: "",
  phone: "",
  email: "",
  service: contactForm.fields.service.options[0],
  location: "",
  message: "",
};

export function EnquiryForm({ idPrefix = "enquiry" }: { idPrefix?: string }) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.companyName.trim())
      next.companyName = "Please enter your company or organization.";
    if (!form.phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.location.trim())
      next.location = "Please enter the project location.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please add a short project message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMessage = () =>
    [
      `Project Enquiry — ${company.name}`,
      `Name: ${form.name.trim()}`,
      `Company: ${form.companyName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Service: ${form.service}`,
      `Location: ${form.location.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join("\n");

  const handleWhatsApp = () => {
    setHandoffNotice(null);
    if (!validate()) return;
    const url = `${company.contact.whatsappHref}?text=${encodeURIComponent(
      buildMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setHandoffNotice(
      "Opening WhatsApp with your pre-filled enquiry. Please press send inside WhatsApp to deliver it."
    );
  };

  const handleEmail = () => {
    setHandoffNotice(null);
    if (!validate()) return;
    const subject = `Project Enquiry: ${form.service} — ${form.companyName.trim()}`;
    const url = `${company.contact.emailHref}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildMessage())}`;
    window.location.href = url;
    setHandoffNotice(
      "Opening your email client with the pre-filled enquiry. Please press send inside your email app to deliver it."
    );
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const inputBase =
    "mt-1.5 w-full min-w-0 max-w-full rounded-sm border bg-navy-deep/80 px-3.5 py-2.5 text-sm text-white placeholder:text-ink-dim/60 transition-colors focus:border-cyan-fiber focus:outline-none focus:ring-1 focus:ring-cyan-fiber";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleWhatsApp();
      }}
      noValidate
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
          >
            {contactForm.fields.name.label} *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder={contactForm.fields.name.placeholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
            className={`${inputBase} ${
              errors.name ? "border-amber-signal" : "border-navy-border"
            }`}
          />
          {errors.name && (
            <p
              id={`${idPrefix}-name-err`}
              className="mt-1 flex items-center gap-1 text-xs text-amber-signal"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
          >
            {contactForm.fields.company.label} *
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            value={form.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder={contactForm.fields.company.placeholder}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? `${idPrefix}-company-err` : undefined
            }
            className={`${inputBase} ${
              errors.companyName ? "border-amber-signal" : "border-navy-border"
            }`}
          />
          {errors.companyName && (
            <p
              id={`${idPrefix}-company-err`}
              className="mt-1 flex items-center gap-1 text-xs text-amber-signal"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.companyName}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
          >
            {contactForm.fields.phone.label} *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder={contactForm.fields.phone.placeholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
            className={`${inputBase} ${
              errors.phone ? "border-amber-signal" : "border-navy-border"
            }`}
          />
          {errors.phone && (
            <p
              id={`${idPrefix}-phone-err`}
              className="mt-1 flex items-center gap-1 text-xs text-amber-signal"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
          >
            {contactForm.fields.email.label} *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder={contactForm.fields.email.placeholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
            className={`${inputBase} ${
              errors.email ? "border-amber-signal" : "border-navy-border"
            }`}
          />
          {errors.email && (
            <p
              id={`${idPrefix}-email-err`}
              className="mt-1 flex items-center gap-1 text-xs text-amber-signal"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-service`}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
          >
            {contactForm.fields.service.label} *
          </label>
          <select
            id={`${idPrefix}-service`}
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            className={`${inputBase} border-navy-border`}
          >
            {contactForm.fields.service.options.map((option) => (
              <option key={option} value={option} className="bg-navy text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-location`}
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
          >
            {contactForm.fields.location.label} *
          </label>
          <input
            id={`${idPrefix}-location`}
            type="text"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder={contactForm.fields.location.placeholder}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={
              errors.location ? `${idPrefix}-location-err` : undefined
            }
            className={`${inputBase} ${
              errors.location ? "border-amber-signal" : "border-navy-border"
            }`}
          />
          {errors.location && (
            <p
              id={`${idPrefix}-location-err`}
              className="mt-1 flex items-center gap-1 text-xs text-amber-signal"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.location}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim"
        >
          {contactForm.fields.message.label} *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder={contactForm.fields.message.placeholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? `${idPrefix}-message-err` : undefined
          }
          className={`${inputBase} resize-y ${
            errors.message ? "border-amber-signal" : "border-navy-border"
          }`}
        />
        {errors.message && (
          <p
            id={`${idPrefix}-message-err`}
            className="mt-1 flex items-center gap-1 text-xs text-amber-signal"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-amber-signal px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-fiber amber-glow"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {contactForm.buttons.whatsapp}
          <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleEmail}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-cyan-fiber/60 bg-navy-elevated px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-fiber hover:bg-cyan-fiber/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-fiber"
        >
          <Mail className="h-4 w-4 text-cyan-fiber" aria-hidden="true" />
          {contactForm.buttons.email}
          <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
        </button>
      </div>

      <p className="font-mono text-[11px] leading-relaxed text-ink-dim">
        {contactForm.helperNote}
      </p>

      {handoffNotice && (
        <div
          role="status"
          className="rounded-sm border border-cyan-fiber/45 bg-cyan-fiber/10 px-4 py-3 text-xs leading-relaxed text-cyan-glow"
        >
          {handoffNotice}
        </div>
      )}
    </form>
  );
}
