// app/about/page.tsx
export default function About() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Tentang Saya</h1>
      <p className="mb-6">
        Saya adalah seorang pengembang web dengan pengalaman dalam membuat
        aplikasi modern menggunakan React, Next.js, dan teknologi lainnya.
      </p>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-3">Keahlian</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>React & Next.js</li>
          <li>JavaScript/TypeScript</li>
          <li>Tailwind CSS</li>
          <li>UI/UX Design</li>
        </ul>
      </div>
    </div>
  );
}
