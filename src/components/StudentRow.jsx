import { useState } from "react";

function StudentRow({ student, index, updateScore }) {
  const [newScore, setNewScore] = useState(student.score);

  const isPass = student.score >= 40;

  return (
    <tr className={isPass ? "row-pass" : "row-fail"}>
      {/* NAME */}
      <td>{student.name}</td>

      {/* SCORE */}
      <td>{student.score}</td>

      {/* STATUS */}
      <td>
        <span className={isPass ? "pass" : "fail"}>
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>

      {/* UPDATE */}
      <td>
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
        />

        <button onClick={() => updateScore(index, Number(newScore))}>
          SAVE
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;