"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function generatePlan() {
  

  try {
    setLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
      }),
    });

    const data = await res.json();

    setResponse(data.response);
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  } finally {
    setLoading(false);
  }
}
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-4xl">
        
        <h1 className="text-5xl font-bold text-blue-600">
          StudyPilot AI
        </h1>

        <p className="mt-4 text-lg text-gray-700">
          AI-powered study planning agent for students.
        </p>

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-lg">
          
          <h2 className="text-2xl font-semibold">
            Welcome 👋
          </h2>

          <p className="mt-3 text-gray-600">
            Describe your exam and let AI generate a study plan.
          </p>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: I have DBMS exam in 7 days..."
            className="mt-6 h-40 w-full rounded-xl border p-4 outline-none"
          />

          <button
            onClick={generatePlan}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            {loading ? "Generating..." : "Generate Study Plan"}
          </button>

          {response && (
            <div className="mt-10 rounded-xl bg-gray-100 p-6 whitespace-pre-wrap">
              {response}
            </div>
          )}

        </div>
      </div>
    </main>
  );
}