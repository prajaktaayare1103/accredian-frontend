"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { encryptPassword } from "@/utils/encrypt";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

 function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, options, retries = 3) {
  let delay = 1000;

  for (let attempt = 1; attempt <= retries; attempt++) {
    const response = await fetch(url, options);

    if (response.ok) {
      return response;
    }

    // Don't retry for client errors like 400 or 401
    if (response.status < 500) {
      return response;
    }

    console.log(`Attempt ${attempt} failed with ${response.status}`);

    if (attempt === retries) {
      return response;
    }

    console.log(`Retrying in ${delay / 1000} second(s)...`);

    await sleep(delay);

    delay *= 2;
  }
}

  async function handleLogin(e) {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    // Load RSA public key
    const publicKey = await fetch("/public.pem").then((res) => res.text());

    // Encrypt password
    const encryptedPassword = await encryptPassword(password, publicKey);

    const res = await fetchWithRetry(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username,
        password: encryptedPassword,
      }),
    });

    const data = await res.json();

console.log("Response status:", res.status);
console.log("Response data:", data);

if (!res.ok) {
  setError(data.message || "Login failed");
  setLoading(false);
  return;
}

console.log("About to navigate...");

router.push("/");

console.log("router.push called");
  } catch (err) {
    console.error(err);

    setError("Unable to connect to backend server.");
    setLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">
        <h1 className="text-3xl font-bold text-center text-black mb-6">
          Sign In
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Please enter your Username"
              required
              className="w-full border p-3 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Please enter your Password"
              required
              className="w-full border p-3 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition mt-2 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-xs text-gray-500 text-center border-t pt-4">
          Default Credentials: <span className="font-mono text-black">admin / abcdef</span>
        </div>
      </div>
    </main>
  );
}
