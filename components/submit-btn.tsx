"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { Send } from "lucide-react";
import { contactCopy } from "@/lib/copy";

type SubmitBtnProps = {
  pending?: boolean;
};

export default function SubmitBtn({ pending }: SubmitBtnProps) {
  const { pending: formStatusPending } = useFormStatus();
  const isPending = pending ?? formStatusPending;

  return (
    <button
      type="submit"
      disabled={isPending}
      aria-disabled={isPending}
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto dark:text-[#09131C]"
    >
      {isPending ? (
        <>
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
          <span>{contactCopy.submittingLabel}</span>
        </>
      ) : (
        <>
          <span>{contactCopy.submitLabel}</span>
          <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
        </>
      )}
    </button>
  );
}
