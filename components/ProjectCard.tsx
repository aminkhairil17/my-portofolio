// components/ProjectCard.tsx
interface ProjectCardProps {
  title: string;
  description: string;
  link: string;
}

export default function ProjectCard({
  title,
  description,
  link,
}: ProjectCardProps) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
      <a
        href={link}
        className="text-blue-500 mt-3 inline-block hover:underline"
      >
        Lihat Detail
      </a>
    </div>
  );
}
