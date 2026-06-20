import { FaUsers, FaBookOpen, FaTrash }
from "react-icons/fa";

function CourseCard({
  title,
  students,
  onDelete
}) {
  return (
    <div className="card">
      <div className="card-header">
        <FaBookOpen
          className="course-icon"
        />

        <h2>
          {title}
        </h2>
      </div>

      <p>
        <FaUsers />
        {" "}
        Students : {students}
      </p>

      <div className="btn-group">
        <button
          className="view-btn"
        >
          View Course
        </button>

        <button
          className="delete-btn"
          onClick={onDelete}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default CourseCard;