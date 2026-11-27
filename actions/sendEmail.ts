"use server";

import React from "react";
import { headers } from "next/headers";
import { Resend } from "resend";
import { validateString, validateEmail } from "@/lib/utils";
import { contactCopy } from "@/lib/copy";
import ContactFormEmail from "@/email/contact-form-email";

const GENERIC_SEND_ERROR = contactCopy.genericSendError;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_KEYS = 500;

// shortcut: in-memory per-IP rate limit protects a single server instance;
// pair with a Vercel Firewall rate-limit rule for cross-instance protection.
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string, now = Date.now()): boolean {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (ipHits.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, timestamps] of ipHits.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, fresh);
      }
    }
  }

  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

async function getClientIp(): Promise<string> {
  try {
    const reqHeaders = await headers();
    const forwardedFor = reqHeaders.get("x-forwarded-for");
    if (forwardedFor) {
      const firstIp = forwardedFor.split(",")[0]?.trim();
      if (firstIp) return firstIp;
    }
    const realIp = reqHeaders.get("x-real-ip")?.trim();
    if (realIp) return realIp;
  } catch {
    // Fallback when headers() is unavailable outside a request context.
  }
  return "unknown";
}

export const sendEmail = async (formData: FormData) => {
  const website = formData.get("website");
  if (typeof website === "string" && website.trim().length > 0) {
    return {
      data: { id: "ignored" },
    };
  }

  const clientIp = await getClientIp();
  if (isRateLimited(clientIp)) {
    return {
      error: contactCopy.rateLimitError,
    };
  }

  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  if (!validateEmail(senderEmail, 320)) {
    return {
      error: contactCopy.validationEmailError,
    };
  }
  if (!validateString(message, 5000) || !(message as string).trim()) {
    return {
      error: contactCopy.validationMessageError,
    };
  }

  // Resend's onboarding@resend.dev test sender only delivers to the Resend
  // account owner's email unless a verified domain is configured.
  const recipientEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "sowmikmitv@gmail.com";

  try {
    // Created lazily: Resend v6 throws on construction if the API key is
    // missing, which must not break the build when the env var is absent.
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Resend v6 resolves with { data, error } instead of throwing on API errors.
    const { data, error } = await resend.emails.send({
      from: "Contact Form<onboarding@resend.dev>",
      to: recipientEmail,
      subject: "Message from contact form of portfolio website",
      replyTo: (senderEmail as string).trim(),
      react: React.createElement(ContactFormEmail, {
        message: (message as string).trim(),
        senderEmail: (senderEmail as string).trim(),
      }),
    });

    if (error) {
      console.error("Error sending email:", error);
      return {
        error: GENERIC_SEND_ERROR,
      };
    }

    return {
      data,
    };
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    return {
      error: GENERIC_SEND_ERROR,
    };
  }
};
