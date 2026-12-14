import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export function generateStaticParams() {
  return initialCourses.map((course) => ({ code: course.code.replace(" ", "-") }));
}

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((item) => item.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missing = course.prereq.filter((prerequisite) => !student.completed.includes(prerequisite));
  const full = course.enrolled === MAX_SEATS;

  return (
    <>
      <div className="registration-intro">
        <Link href="/registration/courses">Back to offered courses</Link>
        <h1>{course.name}</h1>
        <p>{course.code}</p>
      </div>
      <section className="registration-panel registration-detail">
        <h2>Course details</h2>
        <dl className="registration-facts">
          <div>
            <dt>Credits</dt>
            <dd>{course.credits}</dd>
          </div>
          <div>
            <dt>Prerequisite</dt>
            <dd>{course.prereq.join(", ") || "None"}</dd>
          </div>
          <div>
            <dt>Seats</dt>
            <dd>
              {course.enrolled} / {MAX_SEATS} ·{" "}
              {full ? <span className="registration-full">FULL</span> : `${MAX_SEATS - course.enrolled} seats left`}
            </dd>
          </div>
        </dl>
        <p className={`registration-message ${missing.length ? "registration-error" : "registration-success"}`}>
          {missing.length ? `Not eligible: missing ${missing.join(", ")}` : "Eligible"}
        </p>
      </section>
    </>
  );
}
