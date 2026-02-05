// src/app/projects/page.tsx
import Image from "next/image";
import Link from "next/link";

interface Project {
  id: number;
  title: string;
  desc: React.ReactNode; // 👈 text + link allow karega
  img: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: "Store",
      desc: (
        <>
         
          <Link
            href="https://project-mu-six-55.vercel.app/"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            View Project
          </Link>
        </>
      ),
      img: "/app.jpeg",
    },
    {
      id: 2,
      title: "AI Humanizer",
      desc: (
        <>
        
          <a
            href="https://asmi-amber.vercel.app/"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            Open Demo
          </a>
        </>
      ),
      img: "/human.jpeg",
    },
    {
      id: 3,
      title: "Job Portal",
      desc: (
        <>
          <Link
            href="https://arishman.vercel.app/"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            Try Now
          </Link>
        </>
      ),
      img: "/j.p.jpeg",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg shadow hover:shadow-lg transition p-4"
          >
            <Image
              src={p.img}
              alt={p.title}
              width={500}
              height={300}
              className="rounded mb-4 object-cover"
            />
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}