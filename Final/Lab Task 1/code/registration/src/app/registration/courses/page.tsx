import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <>
      <div className="registration-intro">
        <h1>Offered courses</h1>
        <p>Select a course code to view its details and prerequisite eligibility.</p>
      </div>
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
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((course) => (
              <tr key={course.code}>
                <th scope="row">
                  <Link href={`/registration/courses/${course.code.replace(" ", "-")}`}>
                    {course.code}
                  </Link>
                </th>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td>{course.prereq.join(", ") || "None"}</td>
                <td>{course.enrolled} / {MAX_SEATS}</td>
                <td>
                  {course.enrolled === MAX_SEATS ? (
                    <span className="registration-full">FULL</span>
                  ) : (
                    `${MAX_SEATS - course.enrolled} seats left`
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
