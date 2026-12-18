"use client";

import { FormEvent } from "react";

type AppointmentFormProps = {
  email: string;
  labels: {
    title: string;
    description: string;
    name: string;
    phone: string;
    car: string;
    service: string;
    date: string;
    submit: string;
    services: string[];
    note?: string;
  };
};

const inputClass =
  "w-full rounded-lg bg-neutral-100 px-4 py-3 text-sm text-neutral-900 outline-none ring-1 ring-inset ring-neutral-200 transition placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-brand";

// Enquiry form: opens the visitor's mail client with the request filled in.
// This does NOT submit to a backend. Connect to a real backend/service to collect enquiries automatically.
export default function AppointmentForm({ email, labels }: AppointmentFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `${labels.name}: ${data.get("name")}`,
      `${labels.phone}: ${data.get("phone")}`,
      `${labels.car}: ${data.get("car")}`,
      `${labels.service}: ${data.get("service")}`,
      `${labels.date}: ${data.get("date")}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(labels.title + " - CHAMAL AUTO PARTS GARAGE")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border-t-4 border-brand bg-white p-6 text-neutral-900 shadow-2xl shadow-black/40 sm:p-8"
    >
      <h2 className="font-display text-3xl font-semibold uppercase">{labels.title}</h2>
      <p className="mt-2 text-sm text-neutral-500">{labels.description}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="sr-only">{labels.name}</span>
          <input name="name" required placeholder={labels.name} autoComplete="name" className={inputClass} />
        </label>
        <label>
          <span className="sr-only">{labels.phone}</span>
          <input name="phone" type="tel" required placeholder={labels.phone} autoComplete="tel" className={inputClass} />
        </label>
        <label>
          <span className="sr-only">{labels.car}</span>
          <input name="car" placeholder={labels.car} className={inputClass} />
        </label>
        <label>
          <span className="sr-only">{labels.service}</span>
          <select name="service" className={inputClass} defaultValue={labels.services[0]}>
            {labels.services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">{labels.date}</span>
          <input name="date" type="date" aria-label={labels.date} className={inputClass} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-brand px-6 py-4 text-sm font-bold uppercase tracking-wider text-on-brand transition hover:brightness-110"
      >
        {labels.submit}
      </button>
      {labels.note && <p className="mt-4 text-xs leading-5 text-neutral-500">{labels.note}</p>}
    </form>
  );
}
