import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { profile, projects } from "./data";

function ProjectCard({ project }) {
  return (
    <article className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-tile transition-transform hover:-translate-y-1 hover:shadow-glow">
      {project.comingSoon ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="ribbon flex h-20 w-[160%] items-center justify-center bg-ink-raised">
            <span className="text-xl font-bold tracking-[0.2em] text-blush">EM BREVE</span>
          </div>
        </div>
      ) : (
        <a href={project.link} className="flex h-full items-end p-6">
          <h3 className="text-2xl font-bold text-blush-foreground">{project.title}</h3>
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projetos" className="bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-pixel text-5xl text-foreground md:text-6xl">Projetos</h2>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-80 rounded-full bg-ink-raised py-3 text-lg font-semibold text-foreground transition-colors hover:bg-blush hover:text-blush-foreground"
          >
            {showAll ? "Ver menos" : "Ver mais"}
          </button>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-xl font-semibold text-foreground underline-offset-4 hover:text-blush hover:underline"
          >
            <FaGithub className="text-2xl" /> Repositórios no GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
