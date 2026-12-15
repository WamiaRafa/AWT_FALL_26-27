"use client"; // useState, onClick

import { useState } from "react";
import { Course, student, initialCourses, MAX_CREDITS, MAX_SEATS } from "../data";

type Message = { text: string; type: "success" | "error" };

// Component 1 + Props: one row for one course
function CourseRow({ course, onTake }: { course: Course; onTake: (course: Course) => void }) {
  return (
    <tr className="border-b">
      <td className="p-2 whitespace-nowrap">{course.code}</td>
      <td className="p-2">{course.name}</td>
      <td className="p-2">{course.credits}</td>
      <td className="p-2">{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td className="p-2 whitespace-nowrap">{course.enrolled} / {MAX_SEATS}</td>
      <td className="p-2">
        {course.enrolled >= MAX_SEATS ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span>{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td className="p-2">
        <button onClick={() => onTake(course)} className="rounded border px-3">
          Take
        </button>
      </td>
    </tr>
  );
}

// Component 2 + Props: the registered courses panel
function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="rounded-lg border p-3">
      <h2 className="text-xl font-semibold">Registered Courses</h2>

      {registered.length === 0 && <p className="my-2">No course registered yet.</p>}

      {registered.map((c) => (
        <div key={c.code} className="my-2 flex items-center justify-between gap-2 border-b pb-2">
          <span>
            {c.code} - {c.name} ({c.credits} cr)
          </span>
          <button onClick={() => onDrop(c.code)} className="rounded border px-3">
            Drop
          </button>
        </div>
      ))}

      <p className="font-semibold">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  // State
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function takeCourse(course: Course) {
    // Rule 1: no duplicate
    if (registered.some((c) => c.code === course.code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed: immutable updates
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function dropCourse(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped successfully.`, type: "success" });
  }

  return (
    <main className="mx-auto max-w-7xl p-6">
      <h1 className="text-3xl font-bold">Course Registration</h1>

      <div className="my-3 rounded-lg border p-3">
        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>
        <p>Completed Courses: {student.completed.join(", ")}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="overflow-x-auto lg:col-span-2">
          <table className="w-full border text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Code</th>
                <th className="p-2">Name</th>
                <th className="p-2">Credits</th>
                <th className="p-2">Prerequisite</th>
                <th className="p-2">Seats</th>
                <th className="p-2">Status</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <CourseRow key={c.code} course={c} onTake={takeCourse} />
              ))}
            </tbody>
          </table>
        </div>

        {/* sticky: message and panel stay visible while scrolling.
            order-first: on a small screen they come above the table */}
        <aside className="order-first self-start lg:sticky lg:top-4 lg:order-none">
          {message && (
            <p
              className={`mb-3 rounded-lg border p-3 font-semibold ${
                message.type === "success" ? "border-green-600 text-green-700" : "border-red-600 text-red-700"
              }`}
            >
              {message.text}
            </p>
          )}
          <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={dropCourse} />
        </aside>
      </div>
    </main>
  );
}
