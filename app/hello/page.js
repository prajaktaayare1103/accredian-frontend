"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function HelloPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadMessage() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${apiUrl}/api/hello`, {
          credentials: "include",
        });

        if (res.status === 401) {
          router.push("/login");
          return;
        }

        const data = await res.json();
        setMessage(data.message);
      } catch (err) {
        setMessage("Error fetching data from backend.");
      } finally {
        setLoading(false);
      }
    }

    loadMessage();
  }, [router]);

  return (
    <main className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold mb-5 text-black">
          Hello World
        </h1>

        <p className="text-xl text-gray-700">
          {loading ? "Loading..." : message}
        </p>
      </div>
    </main>
  );
}