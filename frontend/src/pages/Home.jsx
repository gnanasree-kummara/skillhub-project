import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import CourseCard from "../components/CourseCard";
import API from "../api/courseApi";

function Home() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCourse, setSelectedCourse] =
    useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  async function fetchCourses() {
    try {
      const response =
        await API.get("/courses");

      setCourses(response.data);
    } catch (err) {
      setError(
        "Unable to Load Courses"
      );
    } finally {
      setLoading(false);
    }
  }

  async function deleteCourse(id) {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this course?"
      );

    if (!confirmDelete)
      return;

    try {

      await API.delete(
        `/courses/${id}`
      );

      setCourses(
        courses.filter(
          (course) =>
            course._id !== id
        )
      );

    } catch (error) {
      alert(
        "Failed To Delete Course"
      );
    }
  }

  if (loading)
    return <h2>Loading Courses...</h2>;

  if (error)
    return <h2>{error}</h2>;

  return (
    <>
      <Hero />

      <input
        className="search"
        type="text"
        placeholder="Search Course"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="courses">

        {courses
          .filter((course) =>
            course.title
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
          )
          .map((course) => (

            <div
              key={course._id}
              className="course-wrapper"
            >

              <CourseCard
                title={course.title}
                students={course.students}
                onDelete={() =>
                  deleteCourse(
                    course._id
                  )
                }
              />

              <button
                className="details-btn"
                onClick={() =>
                  setSelectedCourse(
                    course
                  )
                }
              >
                Show Details
              </button>

            </div>
          ))}

      </div>

      {selectedCourse && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>
              {selectedCourse.title}
            </h2>

            <p>
              Students :
              {" "}
              {selectedCourse.students}
            </p>

            <button
              onClick={() =>
                setSelectedCourse(
                  null
                )
              }
            >
              Close
            </button>

          </div>

        </div>
      )}

    </>
  );
}

export default Home;