
import React, { useState } from "react";

function App() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Java Programming", seats: 3 },
    { id: 2, name: "React JS", seats: 0 },
    { id: 3, name: "Python", seats: 2 },
    { id: 4, name: "Web Development", seats: 1 }
  ]);

  const [message, setMessage] = useState("");

  const enrollCourse = (id) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) => {
        if (course.id === id) {
          if (course.seats <= 0) {
            setMessage("Enrollment failed! No seats available.");
            return course;
          }

          setMessage("Successfully enrolled in " + course.name);

          return {
            ...course,
            seats: course.seats - 1
          };
        }

        return course;
      })
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Training Portal</h1>
      <h2>Available Courses</h2>

      {courses.map((course) => (
        <div
          key={course.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            margin: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{course.name}</h3>

          <p>Remaining Seats: {course.seats}</p>

          <button
            onClick={() => enrollCourse(course.id)}
            disabled={course.seats === 0}
          >
            {course.seats === 0 ? "Full" : "Enroll"}
          </button>
        </div>
      ))}

        

      <h3>{message}</h3>
    </div>
  );
}

export default App;
