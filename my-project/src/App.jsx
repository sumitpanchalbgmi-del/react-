import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [marks1, setMarks1] = useState("");
  const [marks2, setMarks2] = useState("");
  const [marks3, setMarks3] = useState("");

  const [total, setTotal] = useState(0);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const t =
      Number(marks1) + Number(marks2) + Number(marks3);
    setTotal(t);

    const p = t ? (t / 300) * 100 : 0;
    setPercentage(p.toFixed(2));
  }, [marks1, marks2, marks3]);

  return (
    <div>
      <Navbar title="🎓 Student Dashboard" />

      <div className="container">
        <div className="card">
          <h2>Enter Marks</h2>

          <input
            type="number"
            placeholder="Subject 1"
            onChange={(e) => setMarks1(e.target.value)}
          />
          <input
            type="number"
            placeholder="Subject 2"
            onChange={(e) => setMarks2(e.target.value)}
          />
          <input
            type="number"
            placeholder="Subject 3"
            onChange={(e) => setMarks3(e.target.value)}
          />

          <Result total={total} percentage={percentage} />
        </div>
      </div>
    </div>
  );
}

export default App;