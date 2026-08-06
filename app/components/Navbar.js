"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  // Hide Navbar on login page
  if (pathname === "/login") return null;

  async function handleLogout() {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      await fetch(`${apiUrl}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <header className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <div className="flex gap-6 items-center">
        <Link href="/" className="font-bold text-xl hover:text-blue-400">
          Mini Projects
        </Link>
        <Link href="/hello" className="text-gray-300 hover:text-white transition">
          Hello World
        </Link>
        <Link href="/hello-repeat" className="text-gray-300 hover:text-white transition">
          Repeat Hello
        </Link>
      </div>
      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
      >
        Logout
      </button>
    </header>
  );
}
