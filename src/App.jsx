import { createContext, useContext } from "react";

const LMSContext = createContext();

function App() {
  const student = {
    name: "Induja",
    courses: ["React JS", "JavaScript", "Bootstrap"],
    profile: "Beginner"
  };

  return (
    <LMSContext.Provider value={student}>
      <StudentDashboard />
    </LMSContext.Provider>
  );
}

function StudentDashboard() {
  const student = useContext(LMSContext);

  return (
    <div>
      <h1>LMS User Context</h1>

      <h3>Student Name: {student.name}</h3>

      <h3>Enrolled Courses:</h3>

      {student.courses.map((course, index) => (
        <p key={index}>{course}</p>
      ))}

      <h3>Profile: {student.profile}</h3>
    </div>
  );
}

export default App;