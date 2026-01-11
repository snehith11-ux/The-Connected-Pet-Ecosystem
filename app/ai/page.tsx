"use client";

import { useState } from "react";

export default function AIPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = () => {
    setAnswer(
      "Based on general pet-care guidelines, ensure your pet stays hydrated, eats on schedule, and consult a vet if symptoms persist."
    );
  };

  return (
    <main className="min-h-screen p-6 bg-black-100">
      <h1 className="text-2xl font-bold mb-4">🤖 AI Pet Assistant</h1>

      <input
        className="w-full p-3 border rounded mb-4"
        placeholder="Ask the AI about pet care..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={askAI}
      >
        Ask AI
      </button>

      {answer && (
        <div className="mt-6 p-4 bg-black rounded shadow">
          <strong>AI Response:</strong>
          <p className="mt-2">{answer}</p>
        </div>
      )}
    </main>
  );
}
