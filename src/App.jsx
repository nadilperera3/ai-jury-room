import { useState } from "react";

export default function App() {
  const [proposal, setProposal] = useState("");
  const [results, setResults] = useState(null);

  const analyzeProposal = () => {
    const text = proposal.toLowerCase();

    const jurors = [
      {
        role: "Economic Juror",
        decision:
          text.includes("increase") || text.includes("growth")
            ? "Approve"
            : "Review",
        reason: text.includes("increase")
          ? "This proposal suggests expansion which can boost economic activity."
          : "Economic impact is unclear and needs more detail.",
      },
      {
        role: "Risk Juror",
        decision:
          text.includes("risk") || text.includes("danger")
            ? "Reject"
            : "Review",
        reason: text.includes("risk")
          ? "The proposal introduces potential risks that must be addressed."
          : "No major risks detected, but further evaluation is needed.",
      },
      {
        role: "Community Juror",
        decision:
          text.includes("community") || text.includes("people")
            ? "Approve"
            : "Review",
        reason:
          text.includes("community") || text.includes("people")
            ? "This proposal has positive social value and supports community needs."
            : "Community impact is not clearly defined.",
      },
    ];

    const approveCount = jurors.filter((j) => j.decision === "Approve").length;
    const rejectCount = jurors.filter((j) => j.decision === "Reject").length;
    const reviewCount = jurors.filter((j) => j.decision === "Review").length;

    let finalDecision = "";
    let finalReason = "";

    if (approveCount >= 2) {
      finalDecision = "APPROVED";
      finalReason =
        "A majority of jurors supported the proposal after evaluating its benefits.";
    } else if (rejectCount >= 1 && approveCount === 0) {
      finalDecision = "REJECTED";
      finalReason =
        "The proposal raised strong concerns and did not receive enough positive support.";
    } else {
      finalDecision = "NEEDS FURTHER REVIEW";
      finalReason =
        "The jury produced a mixed outcome, so the proposal should be reviewed in more detail.";
    }

    setResults({ jurors, finalDecision, finalReason });
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        ⚖️ AI Jury Room
      </h1>

      <textarea
        placeholder="Enter your proposal..."
        value={proposal}
        onChange={(e) => setProposal(e.target.value)}
        style={{
          width: "100%",
          height: "120px",
          marginBottom: "15px",
          padding: "15px",
          fontSize: "16px",
          borderRadius: "10px",
          border: "none",
        }}
      />

      <div style={{ textAlign: "center" }}>
        <button
          onClick={analyzeProposal}
          style={{
            padding: "10px 25px",
            fontSize: "16px",
            borderRadius: "8px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Analyze
        </button>
      </div>

      {results && (
        <div style={{ marginTop: "30px" }}>
          {results.jurors.map((j, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#1e293b",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{j.role}</h3>
              <p>
                <strong>Decision:</strong>{" "}
                <span
                  style={{
                    color:
                      j.decision === "Approve"
                        ? "#22c55e"
                        : j.decision === "Reject"
                          ? "#ef4444"
                          : "#facc15",
                    fontWeight: "bold",
                  }}
                >
                  {j.decision}
                </span>
              </p>
              <p>
                <strong>Reason:</strong> {j.reason}
              </p>
            </div>
          ))}

          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              borderRadius: "12px",
              backgroundColor: "#111827",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                color:
                  results.finalDecision === "APPROVED"
                    ? "#22c55e"
                    : results.finalDecision === "REJECTED"
                      ? "#ef4444"
                      : "#facc15",
              }}
            >
              Final Decision: {results.finalDecision}
            </h2>
            <p style={{ marginTop: "10px", opacity: 0.8 }}>
              {results.finalReason}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
