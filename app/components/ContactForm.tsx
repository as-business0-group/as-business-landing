"use client";

import { useState } from "react";
import { site } from "../site";

const interests = [
  "Export: meat and livestock",
  "Import",
  "Manufacturing",
  "Tour and travel",
  "Investment or partnership",
  "Other",
];

const field =
  "w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-text placeholder:text-muted/60 focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/25";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `Inquiry: ${get("interest")} — ${get("company") || get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Country: ${get("country")}`,
      `Email: ${get("email")}`,
      `Interested in: ${get("interest")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-medium">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Company
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Country
        <input name="country" autoComplete="country-name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        What are you interested in?
        <select name="interest" className={field} defaultValue={interests[0]}>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        Message
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Tell us what you are looking for. For export orders, include product, quantity and destination."
          className={field}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-forest px-7 py-3 font-semibold text-white transition-colors hover:bg-ink"
        >
          Send inquiry
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {opened
            ? `Your email app should open with the inquiry ready. If it didn't, write to ${site.email}.`
            : "Opens your email app with the details filled in."}
        </p>
      </div>
    </form>
  );
}
