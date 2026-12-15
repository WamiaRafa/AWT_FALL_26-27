// URL: /registration/courses/CSC-2211  ([code] is dynamic)
// Server Component

import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { initialCourses, student, MAX_SEATS } from "../../data";

async function CourseDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  // Unknown code -> 404 page
  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-3xl font-bold">{course.name}</h1>

      <div className="my-4 rounded-lg border p-3">
        <p>Code: {course.code}</p>
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
        <p>Seats: {course.enrolled} / {MAX_SEATS}</p>
        <p>{course.enrolled >= MAX_SEATS ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</p>
      </div>

      {missing ? (
        <p className="font-semibold text-red-600">Not eligible: missing {missing}</p>
      ) : (
        <p className="font-semibold text-green-600">Eligible</p>
      )}

      <Link href="/registration/courses" className="mt-4 inline-block underline">
        Back to all courses
      </Link>
    </main>
  );
}

// Sir's next.config.ts has cacheComponents: true,
// so "await params" must be inside <Suspense>
export default function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <CourseDetail params={params} />
    </Suspense>
  );
}
