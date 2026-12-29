"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

type FormValues = {
  name: string;
  studentId: string;
  email: string;
  eventId: string;
};
type FormErrors = Partial<Record<keyof FormValues, string>>;

const inputBase =
  "w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:ring-2";
const inputOk = "border-gray-300 focus:border-blue-500 focus:ring-blue-500";
const inputBad = "border-red-500 focus:border-red-500 focus:ring-red-500";

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Enter your full name.";
  if (!values.studentId.trim()) errors.studentId = "Enter your student ID.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^\S+@\S+\.\S+$/.test(values.email))
    errors.email = "Enter a valid email, like name@student.aiub.edu.";
  if (!values.eventId) errors.eventId = "Choose an event.";
  return errors;
}

function RegisterForm() {
  const searchParams = useSearchParams();
  const preselected = events.find(
    (e) => String(e.id) === searchParams.get("event") && e.booked < e.seats,
  );

  const [values, setValues] = useState<FormValues>({
    name: "",
    studentId: "",
    email: "",
    eventId: preselected ? String(preselected.id) : "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEvent, setSubmittedEvent] = useState<string | null>(null);

  function update(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      const chosen = events.find((ev) => String(ev.id) === values.eventId);
      setSubmittedEvent(chosen ? chosen.title : "your event");
    }
  }

  function reset() {
    setValues({ name: "", studentId: "", email: "", eventId: "" });
    setErrors({});
    setSubmittedEvent(null);
  }

  if (submittedEvent) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-green-300 bg-green-50 p-8 text-center text-green-800 shadow-lg">
        <p className="text-4xl">✅</p>
        <h2 className="mt-3 text-2xl font-extrabold">You&apos;re registered!</h2>
        <p className="mt-2">
          Thanks, <span className="font-semibold">{values.name}</span>. Your seat
          for <span className="font-bold">{submittedEvent}</span> is confirmed.
        </p>
        <p className="mt-1 text-sm text-green-700">
          Registered under {values.email}.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-800"
        >
          Register another student
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8">
      <h1 className="text-2xl font-extrabold text-slate-900">
        Register for an event
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        All fields are required.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold">
            Full name
          </label>
          <input
            id="name"
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Nusrat Jahan"
            className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="studentId" className="mb-1 block text-sm font-semibold">
            Student ID
          </label>
          <input
            id="studentId"
            type="text"
            value={values.studentId}
            onChange={(e) => update("studentId", e.target.value)}
            placeholder="e.g. 23-12345-1"
            className={`${inputBase} ${errors.studentId ? inputBad : inputOk}`}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="name@student.aiub.edu"
            className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventId" className="mb-1 block text-sm font-semibold">
            Event
          </label>
          <select
            id="eventId"
            value={values.eventId}
            onChange={(e) => update("eventId", e.target.value)}
            className={`${inputBase} ${errors.eventId ? inputBad : inputOk}`}
          >
            <option value="">Select an event</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id} disabled={ev.booked >= ev.seats}>
                {ev.title} ({ev.date}){ev.booked >= ev.seats ? " – Sold out" : ""}
              </option>
            ))}
          </select>
          {errors.eventId && (
            <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Confirm registration
        </button>
      </form>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="text-center text-gray-500">Loading…</p>}>
      <RegisterForm />
    </Suspense>
  );
}
