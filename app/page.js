import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center w-[500px]">
        <h1 className="text-4xl text-black font-bold mb-6">
          Mini Projects
        </h1>

        <div className="flex flex-col gap-4">
          <Link
            href="/hello"
            className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition block"
          >
            Hello World
          </Link>

          <Link
            href="/hello-repeat"
            className="bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition block"
          >
            Repeat Hello World
          </Link>
        </div>
      </div>
    </main>
  );
}