// app/projects/page.tsx
import ProjectCard from "../../components/ProjectCard";

interface Project {
  title: string;
  description: string;
  link: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Proyek 1",
      description: "Deskripsi singkat tentang proyek ini.",
      link: "#",
    },
    {
      title: "Proyek 2",
      description: "Deskripsi singkat tentang proyek kedua.",
      link: "#",
    },
    {
      title: "Proyek 3",
      description: "Deskripsi singkat tentang proyek ketiga.",
      link: "#",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Proyek Saya</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}
