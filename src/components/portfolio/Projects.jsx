import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { profile, projects } from "./data";

function ProjectCard({ project, index }) {
  return (
    <article
      style={{ animationDelay: `${index * 90}ms` }}
      className="animate-card-pop group shine relative aspect-[16/10] cursor-pointer rounded-3xl bg-tile transition-all duration-500 ease-out hover:z-10 hover:scale-[1.06] hover:bg-blush hover:shadow-glow"
    >
      {project.comingSoon ? (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-3xl">
          <div className="ribbon ribbon-shimmer flex h-20 w-[160%] items-center justify-center transition-all duration-500 group-hover:h-24">
            <span className="text-xl font-bold tracking-[0.2em] text-blush transition-all duration-500 group-hover:tracking-[0.4em]">
              EM BREVE
            </span>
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
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i % 3} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="shine w-80 rounded-full bg-ink-raised py-3 text-lg font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-blush hover:text-blush-foreground hover:shadow-glow active:scale-95"
          >
            {showAll ? "Ver menos" : "Ver mais"}
          </button>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 text-xl font-semibold text-foreground underline-offset-4 transition-colors hover:text-blush hover:underline"
          >
            <FaGithub className="text-2xl transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-125" />{" "}
            Repositórios no GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
