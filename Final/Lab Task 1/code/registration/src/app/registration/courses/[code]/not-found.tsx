import Link from "next/link";

export default function CourseNotFound() {
  return (
    <section className="registration-panel registration-detail">
      <h1>404 · Course not found</h1>
      <p>The requested course code is absent from the offered courses.</p>
      <Link className="registration-button" href="/registration/courses">
        Browse offered courses
      </Link>
    </section>
  );
}
