"use client";

import { useState } from "react";

export default function AskPage() {
  const [question, setQuestion] = useState("");

  return (
    <main className="min-h-screen p-6 bg-Black-100">
      <h1 className="text-2xl font-bold mb-4">❓ Ask the Community</h1>

      <textarea
        className="w-full p-3 border rounded mb-4"
        placeholder="Ask your pet-related question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => alert("Question posted (demo)")}
      >
        Post Question
      </button>

      <p className="mt-6 text-gray-600">
        (Demo version – community responses coming soon)
      </p>
    </main>
  );
}
