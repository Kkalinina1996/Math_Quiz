import { useState } from "react";

export default function Answer({ a, b, onAnswer }) {
  const [userInput, setUserInput] = useState("");

  function handleChange(e) {
    setUserInput(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const val = Number.parseInt(userInput, 10);
    // ja nav skaitlis, neskaitām
    if (Number.isNaN(val)) return;
    onAnswer(val);
    setUserInput(""); // notīrām pēc pārbaudes
  }

  return (
    <form onSubmit={handleSubmit} autoComplete="off" style={{ display: "flex", gap: 8, justifyContent: "center" }}>
      <input
        type="number"
        inputMode="numeric"
        placeholder="Введите ответ"
        value={userInput}
        onChange={handleChange}
        style={{ padding: 6, borderRadius: 6, border: "1px solid #aaa" }}
      />
      <button type="submit" style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #888" }}>
        Проверить
      </button>
    </form>
  );
}
