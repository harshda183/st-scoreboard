import { useState } from "react";
import Header from "./components/Header";
import AddStudentForm from "./components/AddStudentForm";
import StudentTable from "./components/StudentTable";


function App() {
  const [students, setStudents] = useState([
    { name: "Aman", score: 78 },
    { name: "Riya", score: 45 },
    { name: "Karan", score: 90 },
    { name: "Neha", score: 68 },
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }]);
  };

  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = newScore;
    setStudents(updated);
  };

  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    students.reduce((acc, curr) => acc + Number(curr.score), 0) / total || 0;

  return (
    <div className="container">
      <Header />

      <AddStudentForm addStudent={addStudent} />

      <div className="stats">
        <div>
          <p>Total</p>
          <h2>{total}</h2>
        </div>

        <div>
          <p>Passed</p>
          <h2>{passed}</h2>
        </div>

        <div>
          <p>Avg Score</p>
          <h2>{avg.toFixed(0)}</h2>
        </div>
      </div>

      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;