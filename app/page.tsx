// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Halo, Saya Nama Kamu</h1>
      <p className="text-lg mb-8">Web Developer & Designer</p>
      <div className="space-x-4">
        <Link
          href="/projects"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Lihat Proyek
        </Link>
        <Link
          href="/about"
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Tentang Saya
        </Link>
      </div>
    </div>
  );
}
