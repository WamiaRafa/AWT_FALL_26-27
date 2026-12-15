

import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold">Offered Courses</h1>
      <p>Total courses: {initialCourses.length}</p>

      <div className="my-4 overflow-x-auto">
        <table className="w-full border text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Code</th>
              <th className="p-2">Name</th>
              <th className="p-2">Credits</th>
              <th className="p-2">Prerequisite</th>
              <th className="p-2">Seats</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => (
              <tr key={c.code} className="border-b">
                <td className="p-2">
                  <Link href={`/registration/courses/${c.code.replace(" ", "-")}`} className="text-blue-600 underline">
                    {c.code}
                  </Link>
                </td>
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.credits}</td>
                <td className="p-2">{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
                <td className="p-2">{c.enrolled} / {MAX_SEATS}</td>
                <td className="p-2">{c.enrolled >= MAX_SEATS ? "FULL" : `${MAX_SEATS - c.enrolled} seats left`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
