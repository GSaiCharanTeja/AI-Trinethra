import { useState } from "react";
import axios from "axios";

function App() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);

  const runAnalysis = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/analyze",
        { transcript }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1100px",
        margin: "auto",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Trinethra AI Analysis Tool
      </h1>

      <h3
        style={{
          textAlign: "center",
          color: "orange",
        }}
      >
        AI Draft – Human Review Required
      </h3>

      <textarea
        rows="10"
        cols="100"
        placeholder="Paste Supervisor Transcript"
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
        }}
      />

      <br />
      <br />

      <button
        onClick={runAnalysis}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Run Analysis
      </button>

      <hr />

      {result && (
        <div>

          {/* SCORE CARD */}

          <div
            style={{
              backgroundColor: "#1e1438",
              border: "2px solid #8b5cf6",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h2>Rubric Score</h2>

            <h1 style={{ color: "#22c55e" }}>
              {result.score?.value ?? "N/A"}
            </h1>

            <p>
              <strong>Band:</strong>{" "}
              {result.score?.band ?? "N/A"}
            </p>

            <p>
              <strong>Label:</strong>{" "}
              {result.score?.label ?? "N/A"}
            </p>

            <p>
              <strong>Confidence:</strong>{" "}
              {result.score?.confidence ?? "N/A"}
            </p>

            <p>
              <strong>Justification:</strong>{" "}
              {result.score?.justification ||
                "Not Available"}
            </p>
          </div>

          {/* EVIDENCE */}

          <h2 style={{ color: "#22c55e" }}>
            Evidence
          </h2>

          {result.evidence?.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#0f2d1f",
                border: "1px solid #22c55e",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
              }}
            >
              <p>
                <strong>Quote:</strong> {item.quote}
              </p>

              <p>
                <strong>Signal:</strong>{" "}
                {item.signal}
              </p>

              <p>
                <strong>Dimension:</strong>{" "}
                {item.dimension}
              </p>

              <p>
                <strong>Interpretation:</strong>{" "}
                {item.interpretation || "N/A"}
              </p>
            </div>
          ))}

          {/* KPI */}

          <h2 style={{ color: "#3b82f6" }}>
            KPI Mapping
          </h2>

          {result.kpiMapping?.map((kpi, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#102542",
                border: "1px solid #3b82f6",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
              }}
            >
              <p>
                <strong>KPI:</strong> {kpi.kpi}
              </p>

              <p>
                <strong>Type:</strong>{" "}
                {kpi.systemOrPersonal}
              </p>

              <p>
                <strong>Evidence:</strong>{" "}
                {typeof kpi.evidence === "string"
                  ? kpi.evidence
                  : JSON.stringify(kpi.evidence)}
              </p>
            </div>
          ))}

          {/* GAPS */}

          <h2 style={{ color: "#ef4444" }}>
            Gap Analysis
          </h2>

          {result.gaps?.map((gap, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#3a1111",
                border: "1px solid #ef4444",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
              }}
            >
              <p>
                <strong>Dimension:</strong>{" "}
                {gap.dimension}
              </p>

              <p>
                <strong>Gap:</strong>{" "}
                {gap.detail}
              </p>
            </div>
          ))}

          {/* FOLLOW UP */}

          <h2 style={{ color: "#f59e0b" }}>
            Follow-up Questions
          </h2>

          {result.followUpQuestions?.map((q, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#3d2b08",
                border: "1px solid #f59e0b",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
              }}
            >
              <p>
                <strong>Question:</strong>{" "}
                {q.question}
              </p>

              <p>
                <strong>Target Gap:</strong>{" "}
                {q.targetGap || "N/A"}
              </p>

              <p>
                <strong>Looking For:</strong>{" "}
                {q.lookingFor || "N/A"}
              </p>
            </div>
          ))}

          {/* RAW JSON */}

          <h2>Raw JSON Response</h2>

          <pre
            style={{
              backgroundColor: "#222",
              color: "white",
              padding: "15px",
              overflowX: "auto",
              borderRadius: "10px",
            }}
          >
            {JSON.stringify(result, null, 2)}
          </pre>

        </div>
      )}
    </div>
  );
}

export default App;