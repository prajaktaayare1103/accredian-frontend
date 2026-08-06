"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HelloRepeat() {
  const [count, setCount] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const router = useRouter();

  async function generateHello() {
    setError("");
    setMessages([]);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiUrl}/api/hello-repeat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          count,
        }),
        credentials: "include",
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      setMessages(data.output);
    } catch (err) {
      setError("Unable to connect to backend.");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-lg p-10 w-[550px]">
        <h1 className="text-3xl font-bold text-black mb-6 text-center">
          Repeat Hello World
        </h1>

        <input
          type="text"
          placeholder="Enter a number"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          className="border w-full p-3 rounded-lg text-black"
        />

        <button
          onClick={generateHello}
          className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Generate
        </button>

        {error && (
          <p className="text-red-600 mt-5">
            {error}
          </p>
        )}

        {messages.length > 0 && (
          <div className="mt-6 bg-gray-100 text-gray-500 rounded-lg p-4 max-h-80 overflow-auto">
            {messages.map((msg, index) => (
              <p key={index} className="py-1">
                {msg}
              </p>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}