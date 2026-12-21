"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";

const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_URL;
// Without a URL, show the popup in development only so visitors never get a
// form that cannot submit.
const enabled = Boolean(endpoint) || process.env.NODE_ENV === "development";
const storageKey = "hsp-newsletter-seen";
const openDelay = 4000;
const submitTimeout = 20000;

// Storage throws when the browser blocks it. The popup should still work.
const hasSeenPopup = () => {
  try {
    return localStorage.getItem(storageKey) !== null;
  } catch {
    return false;
  }
};
const rememberPopup = () => {
  try {
    localStorage.setItem(storageKey, "true");
  } catch {
    // Nothing to do: the popup will show again on the next visit.
  }
};

export default function NewsletterPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pressedBackdrop = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled || hasSeenPopup()) return;

    const timer = window.setTimeout(() => {
      dialogRef.current?.showModal();
      // Start at the heading so phones do not open the keyboard right away.
      headingRef.current?.focus();
    }, openDelay);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (status === "done") headingRef.current?.focus();
  }, [status]);

  // Remember right away because the browser can deliver onClose late. onClose
  // still covers the Escape key.
  const closePopup = () => {
    rememberPopup();
    dialogRef.current?.close();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    setError("");

    try {
      if (!endpoint) throw new Error("NEXT_PUBLIC_NEWSLETTER_URL is not set");
      // Apps Script cannot answer a CORS preflight, so send form data, not JSON.
      const response = await fetch(endpoint, {
        method: "POST",
        signal: AbortSignal.timeout(submitTimeout),
        body: new URLSearchParams({
          email: String(data.get("email")),
          website: String(data.get("website")),
        }),
      });
      const { ok } = await response.json();
      if (ok) {
        rememberPopup();
        setStatus("done");
        return;
      }
      setError("Please check your email address and try again.");
    } catch {
      setError("Something went wrong. Please try again later.");
    }
    setStatus("idle");
  };

  if (!enabled) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="newsletter-heading"
      onClose={rememberPopup}
      // The content fills the dialog, so a direct hit is on the backdrop. Check
      // the press too, so dragging out of the email field does not close it.
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget)
          closePopup();
      }}
      className="bg-hsp-cream text-hsp-charcoal backdrop:bg-hsp-charcoal/80 m-auto w-[calc(100%-40px)] max-w-2xl"
    >
      <div className="relative isolate overflow-hidden py-10 pr-[8%] pl-[10%] max-[641px]:py-8 max-[641px]:pr-6 max-[641px]:pl-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-[22%] bg-[url('/images/brand/riverside-topography.webp')] bg-[length:auto_180%] bg-left bg-no-repeat opacity-40"
        />
        <div
          aria-hidden="true"
          className="before:bg-hsp-orange absolute inset-y-0 left-0 w-[2.5%] bg-[linear-gradient(var(--color-hsp-slate)_0_20%,var(--color-hsp-blue)_20%_50%,var(--color-hsp-silver)_50%_66%,var(--color-hsp-gray)_66%_82%,var(--color-hsp-green)_82%)] before:absolute before:top-[17%] before:-left-full before:aspect-square before:w-[230%] before:rounded-r-full before:content-['']"
        />
        <button
          type="button"
          aria-label="Close newsletter signup"
          className="absolute top-3 right-3 cursor-pointer p-2.5"
          onClick={closePopup}
        >
          <X aria-hidden="true" />
        </button>
        <h2
          ref={headingRef}
          id="newsletter-heading"
          tabIndex={-1}
          className="mr-10 mb-2 text-[length:clamp(30px,_4vw,_44px)] leading-none font-bold tracking-[-0.065em] uppercase outline-none"
        >
          {status === "done" ? "You’re on the list" : "Join our newsletter"}
        </h2>
        <p className="text-[length:clamp(17px,_1.96vw,_21px)] leading-[1.2] font-bold tracking-[-0.045em]">
          {status === "done"
            ? "Thanks for signing up. Look for our next quarterly update in your inbox."
            : "Get launch updates, events and team news every quarter."}
        </p>
        {status !== "done" && (
          <form onSubmit={handleSubmit} className="mt-7">
            <div className="flex gap-3 max-[641px]:flex-col">
              <input
                type="email"
                name="email"
                required
                maxLength={254}
                autoComplete="email"
                aria-label="Email address"
                aria-describedby="newsletter-note"
                placeholder="scotty@ucr.edu"
                className="border-hsp-charcoal placeholder:text-hsp-gray focus-visible:outline-hsp-orange min-w-0 flex-1 border-2 px-4 py-3 text-[length:17px] focus-visible:outline-[3px] focus-visible:outline-offset-2"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-hsp-charcoal text-hsp-cream min-w-32 cursor-pointer rounded-[50px] px-6 py-3 text-[length:20px] leading-none font-bold uppercase shadow-[0_3px_3px_var(--color-hsp-shadow)] disabled:cursor-default disabled:opacity-60"
              >
                {status === "sending" ? "Joining" : "Join"}
              </button>
            </div>
            {/* Bots fill in this hidden field. The script ignores them. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <p id="newsletter-note" className="mt-3 text-sm">
              No spam, just four emails a year.
            </p>
            <p role="alert" className="text-sm font-bold">
              {error}
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
