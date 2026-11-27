"use client";

import React, { useState, useTransition } from "react";
import { AlertCircle, CheckCircle2, Mail } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import SubmitBtn from "@/components/submit-btn";
import { sendEmail } from "@/actions/sendEmail";
import { contactCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";

type FeedbackState = {
  type: "success" | "error";
  text: string;
} | null;

const MAX_MESSAGE_LENGTH = 5000;

export default function Contact() {
  const { ref } = useSectionInView("Contact");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;
    setFeedback(null);

    const formData = new FormData();
    formData.set("senderEmail", senderEmail);
    formData.set("message", message);
    formData.set("website", website);

    startTransition(async () => {
      try {
        const result = await sendEmail(formData);

        if (result?.error) {
          setFeedback({ type: "error", text: result.error });
          return;
        }

        setFeedback({ type: "success", text: contactCopy.successToast });
        setSenderEmail("");
        setMessage("");
        setWebsite("");
      } catch {
        setFeedback({ type: "error", text: contactCopy.genericSendError });
      }
    });
  };

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 pt-20 sm:pt-28"
    >
      <SectionHeading id="contact-heading">
        {contactCopy.heading}
      </SectionHeading>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] text-pretty sm:text-base">
            {contactCopy.availabilityNote}
          </p>

          <div className="border-t border-[var(--border-subtle)] pt-5">
            <p className="text-sm text-[var(--text-secondary)] text-pretty">
              {contactCopy.lead}
            </p>
            <a
              href={`mailto:${contactCopy.email}`}
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-sans text-sm font-medium text-[var(--accent-primary)] underline decoration-[var(--border-control)] underline-offset-4 transition-colors hover:text-[var(--accent-primary-hover)] hover:decoration-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{contactCopy.email}</span>
            </a>
          </div>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <div className="sr-only" aria-hidden="true">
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

          <div>
            <label
              htmlFor="senderEmail"
              className="block text-sm font-medium text-[var(--text-primary)]"
            >
              {contactCopy.emailLabel}
            </label>
            <input
              id="senderEmail"
              name="senderEmail"
              type="email"
              required
              aria-required="true"
              maxLength={320}
              autoComplete="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder={contactCopy.emailPlaceholder}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--accent-primary)]"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                {contactCopy.messageLabel}
              </label>
              <span
                className="font-mono text-xs tabular-nums text-[var(--text-muted)]"
                aria-live="polite"
              >
                {message.length.toLocaleString()} /{" "}
                {MAX_MESSAGE_LENGTH.toLocaleString()}
              </span>
            </div>
            <textarea
              id="message"
              name="message"
              required
              aria-required="true"
              maxLength={MAX_MESSAGE_LENGTH}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={contactCopy.messagePlaceholder}
              className="mt-1.5 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--accent-primary)]"
            />
          </div>

          {feedback && (
            <div
              role={feedback.type === "error" ? "alert" : "status"}
              className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                feedback.type === "success"
                  ? "border-[var(--border-subtle)] bg-[var(--status-tint)] text-[var(--status-tint-ink)]"
                  : "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <SubmitBtn pending={isPending} />
        </form>
      </div>
    </section>
  );
}
