"use client";

import { useState } from "react";
import { initialCourses, MAX_CREDITS, MAX_SEATS, student, type Course } from "../data";

type Message = { type: "success" | "error"; text: string };

type Registration = {
  courses: Course[];
  registered: Course[];
  message: Message | null;
};

function CourseRow({ course, onTake }: { course: Course; onTake: (course: Course) => void }) {
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <tr>
      <th scope="row">{course.code}</th>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.join(", ") || "None"}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>
        {seatsLeft === 0 ? <span className="registration-full">FULL</span> : `${seatsLeft} seats left`}
      </td>
      <td>
        <button
          className="registration-button"
          type="button"
          aria-label={`Take ${course.code}`}
          onClick={() => onTake(course)}
        >
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({
  courses,
  totalCredits,
  onDrop,
}: {
  courses: Course[];
  totalCredits: number;
  onDrop: (course: Course) => void;
}) {
  return (
    <>
      <h2>Registered courses</h2>
      <p className="registration-credits">Total credits: {totalCredits} / {MAX_CREDITS}</p>
      {courses.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul className="registration-taken-list">
          {courses.map((course) => (
            <li key={course.code}>
              <div>
                <strong>{course.code}</strong>
                <p>{course.name} · {course.credits} cr</p>
              </div>
              <button
                className="registration-button registration-drop"
                type="button"
                aria-label={`Drop ${course.code}`}
                onClick={() => onDrop(course)}
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function getRegistrationError(course: Course, registered: Course[], totalCredits: number) {
  if (registered.some((item) => item.code === course.code)) {
    return `You have already taken ${course.name}.`;
  }

  const missing = course.prereq.find((code) => !student.completed.includes(code));
  if (missing) {
    return `Cannot take ${course.name}. Prerequisite not completed: ${missing}.`;
  }

  if (course.enrolled >= MAX_SEATS) {
    return `${course.name} is FULL (${MAX_SEATS}/${MAX_SEATS}).`;
  }

  if (totalCredits + course.credits > MAX_CREDITS) {
    return `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`;
  }

  return null;
}

export default function RegisterPage() {
  const [registration, setRegistration] = useState<Registration>({
    courses: initialCourses,
    registered: [],
    message: null,
  });
  const { courses, registered, message } = registration;
  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function takeCourse(selected: Course) {
    setRegistration((current) => {
      const course = current.courses.find((item) => item.code === selected.code);
      if (!course) return current;

      const credits = current.registered.reduce((sum, item) => sum + item.credits, 0);
      const error = getRegistrationError(course, current.registered, credits);
      if (error) {
        return { ...current, message: { type: "error", text: error } };
      }

      return {
        courses: current.courses.map((item) =>
          item.code === course.code ? { ...item, enrolled: item.enrolled + 1 } : item,
        ),
        registered: [...current.registered, course],
        message: { type: "success", text: `${course.name} registered successfully.` },
      };
    });
  }

  function dropCourse(course: Course) {
    setRegistration((current) => {
      if (!current.registered.some((item) => item.code === course.code)) return current;

      return {
        courses: current.courses.map((item) =>
          item.code === course.code ? { ...item, enrolled: item.enrolled - 1 } : item,
        ),
        registered: current.registered.filter((item) => item.code !== course.code),
        message: { type: "success", text: `${course.name} dropped successfully.` },
      };
    });
  }

  return (
    <>
      <div className="registration-intro">
        <h1>Register for courses</h1>
        <p><strong>{student.name}</strong> · {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>

      <div className="registration-workspace">
        <section>
          <h2>Offered courses</h2>
          <div className="registration-table-scroll">
            <table className="registration-table">
              <thead>
                <tr>
                  <th scope="col">Code</th>
                  <th scope="col">Course</th>
                  <th scope="col">Credits</th>
                  <th scope="col">Prerequisite</th>
                  <th scope="col">Seats</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <CourseRow key={course.code} course={course} onTake={takeCourse} />
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="registration-panel registration-summary" aria-label="Registration summary">
          <RegisteredList courses={registered} totalCredits={totalCredits} onDrop={dropCourse} />
          <div aria-live="polite" aria-atomic="true">
            {message && (
              <p className={`registration-message registration-${message.type}`}>{message.text}</p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
