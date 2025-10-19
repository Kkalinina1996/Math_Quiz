import { useState, useCallback } from "react";
import Answer from "./Answer";

function rand0to9() {
  return Math.floor(Math.random() * 10);
}

export default function MathQuiz() {
  // glabājam uzdevumu stāvoklī
  const [a, setA] = useState(rand0to9());
  const [b, setB] = useState(rand0to9());
  const [points, setPoints] = useState(0);
  const [feedback, setFeedback] = useState(null); // "correct" | "wrong" | null

  const nextQuestion = useCallback(() => {
    setA(rand0to9());
    setB(rand0to9());
  }, []);

  const handleAnswer = useCallback(
    (val) => {
      const correct = a + b;
      if (val === correct) {
        setPoints((p) => p + 1);
        setFeedback("correct");
      } else {
        setPoints((p) => p - 1);
        setFeedback("wrong");
      }
      nextQuestion();
      // Notīrām paziņojumu pēc īsa brīža (nav obligāti)
      setTimeout(() => setFeedback(null), 700);
    },
    [a, b, nextQuestion]
  );

  return (
    <div
      style={{
        background: "#cfe9ff",
        border: "1px solid purple",
        borderRadius: 10,
        padding: 30,
        width: 320,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ margin: 0, marginBottom: 10 }}>Ваши очки: {points}</h2>
      <h1 style={{ margin: "10px 0 16px" }}>
        {a} + {b} = ?
      </h1>

      <Answer a={a} b={b} onAnswer={handleAnswer} />

      {feedback && (
        <div
          style={{
            marginTop: 12,
            fontWeight: 600,
            color: feedback === "correct" ? "#0a7b27" : "#b00020",
          }}
        >
          {feedback === "correct" ? "Верно! +1 очко" : "Неверно. −1 очко"}
        </div>
      )}
    </div>
  );
}
