import Link from "next/link";
import type { ReactNode } from "react";
import { initialCourses } from "./data";
import "./registration.css";

const detailCode = initialCourses[0].code.replace(" ", "-");

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="registration-shell">
      <header className="registration-header">
        <div className="registration-width registration-header-content">
          <Link className="registration-brand" href="/registration">
            AIUB Course Registration
          </Link>
          <nav className="registration-nav" aria-label="Registration">
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href={`/registration/courses/${detailCode}`}>Course Detail</Link>
            <Link href="/registration/register">Register</Link>
          </nav>
        </div>
      </header>
      <main className="registration-width registration-main">{children}</main>
    </div>
  );
}
