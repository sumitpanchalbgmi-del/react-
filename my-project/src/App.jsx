import { useState, useEffect } from "react";

// 🔹 Child Component (Props)
function Result({ total, percentage }) {
  return (
    <div>
      <h2>Total Marks: {total}</h2>
      <h2>Percentage: {percentage}%</h2>
    </div>
  );
}

// 🔹 Main Component
function App() {
  // 🔹 State (useState)
  const [marks1, setMarks1] = useState(0);
  const [marks2, setMarks2] = useState(0);
  const [marks3, setMarks3] = useState(0);

  const [total, setTotal] = useState(0);
  const [percentage, setPercentage] = useState(0);

  // 🔹 useEffect (auto calculate)
  useEffect(() => {
    const t =
      Number(marks1) + Number(marks2) + Number(marks3);
    setTotal(t);

    const p = (t / 300) * 100;
    setPercentage(p.toFixed(2));
  }, [marks1, marks2, marks3]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>📊 Student Marks Calculator</h1>

      {/* Inputs */}
      <input
        type="number"
        placeholder="Subject 1"
        onChange={(e) => setMarks1(e.target.value)}
      /><br /><br />

      <input
        type="number"
        placeholder="Subject 2"
        onChange={(e) => setMarks2(e.target.value)}
      /><br /><br />

      <input
        type="number"
        placeholder="Subject 3"
        onChange={(e) => setMarks3(e.target.value)}
      /><br /><br />

      {/* Props used here */}
      <Result total={total} percentage={percentage} />
    </div>
  );
}

export default App;