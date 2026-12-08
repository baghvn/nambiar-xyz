"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-b border-[#d9d2c3] bg-transparent py-3 font-sans text-base text-[#1c1b19] placeholder:text-[#a39c8c] focus:border-[#8a7048] focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setMessage(
          res.status === 429
            ? "Too many messages. Please try again in a few minutes."
            : "That didn't go through. Check the fields and try again."
        );
      }
    } catch {
      setStatus("error");
      setMessage("Network problem. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <p className="font-serif text-2xl font-light text-[#1c1b19]">
        Thank you. Your message has been received.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10" noValidate>
      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.28em] text-[#8a7048]">
          Name
        </span>
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>

      <label className="block">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.28em] text-[#8a7048]">
          Email
        </span>
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          className={field}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.28em] text-[#8a7048]">
          Message
        </span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          className={`${field} resize-y`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-8">
        <button
          type="submit"
          disabled={status === "sending"}
          className="border-b border-[#1c1b19] pb-2 text-[11px] uppercase tracking-[0.3em] text-[#1c1b19] transition-colors hover:border-[#8a7048] hover:text-[#8a7048] disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-[#8a4a3a]">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
