import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || score === "") return;

    addStudent(name, Number(score));
    setName("");
    setScore("");
  };

  return (
    <div className="form-wrapper">
      {/* TOP BAR */}
      <div className="form-top">
        <div className="left">
          <span className="dot"></span>
          <span>REGISTER STUDENT</span>
        </div>
        <div className="right">NEW ENTRY</div>
      </div>

      {/* INPUT BAR */}
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Score (0-100)"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <button type="submit">+ ADD</button>
      </form>
    </div>
  );
}

export default AddStudentForm;