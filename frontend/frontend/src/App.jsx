import { useState } from "react";
import "./App.css";

function App() {
  const [symptom, setSymptom] = useState("");
  const [period, setPeriod] = useState("");
  const [activity, setActivity] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptom, period, activity }),
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div className="app-container">
      <h2>🩺 간편한 증상 입력</h2>
      <form className="input-form" onSubmit={handleSubmit}>
        <label>현재 증상</label>
        <input
          type="text"
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
          placeholder="예: 두통, 기침..."
          required
        />

        <label>증상 진행 기간</label>
        <input
          type="text"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          placeholder="예: 3일, 1주일..."
          required
        />

        <label>최근 특이 활동</label>
        <input
          type="text"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          placeholder="예: 해외여행, 운동, 음주..."
        />

        <button type="submit">다음</button>
      </form>

      {result && (
        <div className="result-box">
          <h3>분석 결과</h3>
          <p><b>의심 병명:</b> {result.disease}</p>
          <p><b>설명:</b> {result.description}</p>
          <p><b>추천 진료과:</b> {result.department}</p>
        </div>
      )}
    </div>
  );
}

export default App;
