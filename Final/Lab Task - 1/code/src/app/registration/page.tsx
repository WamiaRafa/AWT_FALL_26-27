

import Link from "next/link";

import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
       <h1 className="text-3xl font-bold">Welcome to AIUB Course Registration</h1>

  <div className="my-4 rounded-lg border p-3">
        <p>Name: {student.name}</p>
           <p>ID: {student.id}</p>
          <p>Completed Courses: {student.completed.join(", ")}</p>
      </div>

    <h2 className="text-xl font-semibold">Registration Rules</h2>
      <ol className="my-2 list-decimal pl-6">
         <li>You cannot take the same course twice.</li>
           <li>You must have completed every prerequisite of the course.</li>
        <li>A course can have maximum {MAX_SEATS} students.</li>
        <li>You can take maximum {MAX_CREDITS} credits.</li>
      </ol>

      <Link href="/registration/register" className="mt-3 inline-block rounded border px-4 py-2 font-semibold">
          Start Registration
      </Link>
    </main>
  );
}
