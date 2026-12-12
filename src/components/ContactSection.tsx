"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { profile } from "@/data/profile";

interface ContactSectionProps {
  locale: Locale;
  dict: Dictionary;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection({ locale, dict }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !subject.trim() ||
      message.trim().length < 5
    ) {
      setStatus("error");
      setErrorMessage(dict.contact.form.validationError);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(dict.contact.form.error);
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage(dict.contact.form.error);
    }
  }

  return (
    <section id="contact" className="border-t border-border-subtle/70 bg-orange-soft/45">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Left: Headline */}
          <div className="md:col-span-5">
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
              {dict.contact.titlePrefix}{" "}
              <span className="relative inline-block text-orange-hover">
                {dict.contact.titleAccent}
                <svg
                  viewBox="0 0 120 10"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full text-orange"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7C34 2 86 2 118 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {dict.contact.subtitle}
            </p>
          </div>

          {/* Middle: Direct Contact Info */}
          <div className="space-y-3 text-sm md:col-span-4">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink underline decoration-orange/60 underline-offset-4 hover:text-orange-hover"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full border border-ink/20 bg-cream px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink hover:border-ink"
              >
                {copied ? dict.contact.copiedEmail : dict.contact.copyEmail}
              </button>
            </div>

            <p className="text-xs text-ink-muted">{profile.location[locale]}</p>

            <div className="pt-1">
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink/25 bg-cream px-3.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink"
              >
                {dict.contact.resumeCta}
              </a>
            </div>
          </div>

          {/* Right: Let's Connect Social Icons */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-ink">
              {dict.contact.connectHeading}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-cream font-mono text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-orange-soft"
              >
                GH
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-cream font-mono text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-orange-soft"
              >
                IN
              </a>
              {profile.socials.x && (
                <a
                  href={profile.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-cream font-mono text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-orange-soft"
                >
                  X
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-cream font-mono text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-orange-soft"
              >
                @
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-2xl border border-border-subtle bg-cream p-6 sm:p-7"
        >
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs font-semibold text-ink"
              >
                {dict.contact.form.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={dict.contact.form.namePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-cream-muted/40 px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-cream focus:outline-2 focus:outline-orange"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs font-semibold text-ink"
              >
                {dict.contact.form.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.contact.form.emailPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-cream-muted/40 px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-cream focus:outline-2 focus:outline-orange"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs font-semibold text-ink"
              >
                {dict.contact.form.subjectLabel}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={dict.contact.form.subjectPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-cream-muted/40 px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-cream focus:outline-2 focus:outline-orange"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="block font-mono text-xs font-semibold text-ink"
            >
              {dict.contact.form.messageLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={dict.contact.form.messagePlaceholder}
              className="mt-1.5 w-full rounded-lg border border-border-subtle bg-cream-muted/40 px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-cream focus:outline-2 focus:outline-orange"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              {status === "success" && (
                <p role="status" className="text-xs font-semibold text-ink">
                  {dict.contact.form.success}
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-xs font-semibold text-orange-hover">
                  {errorMessage}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center rounded-lg bg-ink px-5 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-orange hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting"
                ? dict.contact.form.sending
                : dict.contact.form.submit}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
