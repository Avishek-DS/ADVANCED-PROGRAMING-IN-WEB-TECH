import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function RegistrationHome() {
  return (
    <>
      <div className="registration-intro">
        <h1>Welcome, {student.name}</h1>
        <p>Review the registration rules and choose your courses for this semester.</p>
      </div>

      <div className="registration-home-grid">
        <section className="registration-panel">
          <h2>Student information</h2>
          <dl className="registration-facts">
            <div>
              <dt>Name</dt>
              <dd>{student.name}</dd>
            </div>
            <div>
              <dt>Student ID</dt>
              <dd>{student.id}</dd>
            </div>
            <div>
              <dt>Completed courses</dt>
              <dd>{student.completed.join(", ")}</dd>
            </div>
          </dl>
          <Link className="registration-button" href="/registration/register">
            Start registration
          </Link>
        </section>

        <section className="registration-panel">
          <h2>Registration rules</h2>
          <ol className="registration-rules">
            <li><strong>No duplicate.</strong> Take each course only once.</li>
            <li><strong>Prerequisite.</strong> Pass every prerequisite before taking the course.</li>
            <li><strong>Seat limit.</strong> Each course has at most {MAX_SEATS} students.</li>
            <li><strong>Credit limit.</strong> Register for at most {MAX_CREDITS} credits.</li>
          </ol>
        </section>
      </div>
    </>
  );
}
