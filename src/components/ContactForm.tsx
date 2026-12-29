"use client";

import { useState } from "react";
import { links } from "@/data/site";

/*
  Contact form with no backend: on submit it builds a Gmail compose
  link with the recipient, subject and message already filled in, and
  opens it in a new tab. The visitor reviews it in their own Gmail and
  presses Send themselves — so the email really comes from them, and
  Fortune can reply straight to their address.

  encodeURIComponent makes the text safe to travel inside a URL
  (spaces, line breaks, & and ? would otherwise break the link).
*/
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const body = `Hi Fortune,\n\n${message}\n\n— ${name}\n${email}`;

  const gmailUrl =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(links.email)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  const mailtoUrl =
    `mailto:${links.email}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  /* Underline fields, like filling in a printed form. */
  const inputClass =
    "w-full border-b border-line bg-transparent px-1 py-3 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";
  const labelClass = "field-label mb-1 block text-muted";

  return (
    <form
      className="border border-line bg-surface p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          placeholder="A project I want built"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className={inputClass}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Tell me what you want built, or what you want to talk about…"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="field-label mt-8 w-full cursor-pointer bg-accent px-7 py-4 font-medium text-paper transition-opacity hover:opacity-85 sm:w-auto"
      >
        Send via Gmail <span aria-hidden="true">↗</span>
      </button>
      <p className="mt-4 text-sm text-muted">
        This opens Gmail with everything filled in — you just press Send. No
        Gmail?{" "}
        <a
          href={mailtoUrl}
          className="link-line font-medium text-accent"
        >
          Use your mail app instead
        </a>
        .
      </p>
    </form>
  );
}
