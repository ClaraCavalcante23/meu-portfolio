import { useState } from "react";
import hiperFilmesPreview from "@/assets/capa-projeto-1.png";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, projects } from "./data";

function ProjectCard({ project, index }) {
  return (
    <article
      style={{ animationDelay: `${index * 90}ms` }}
      aria-label={project.comingSoon ? `${project.title} — em breve` : project.title}
      className="animate-card-pop group shine relative flex h-full flex-col overflow-hidden rounded-3xl border border-blush/50 bg-ink-soft p-5 transition-all duration-500 ease-out hover:z-10 hover:-translate-y-2 hover:border-blush hover:shadow-glow motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative flex aspect-[16/9] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-blush/20 bg-ink">
        {project.comingSoon ? (
          <div className="ribbon ribbon-shimmer absolute flex h-14 w-[160%] items-center justify-center transition-all duration-500 group-hover:h-16">
            <span className="text-lg font-bold text-blush">EM BREVE</span>
          </div>
        ) : (
          <img src={hiperFilmesPreview} alt="Tela do catálogo Hiper Filmes: busca, menu e três cartões de filmes" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
        )}
      </div>

      <div className="mt-5 flex min-h-7 flex-wrap items-center gap-2">
        {project.comingSoon ? (
          <span className="rounded-full bg-blush/10 px-3 py-1 text-xs font-semibold text-blush">Em desenvolvimento</span>
        ) : project.technologies?.map((technology) => (
          <span key={technology} className="rounded-full bg-blush/10 px-3 py-1 text-xs font-semibold text-blush">{technology}</span>
        ))}
      </div>

      <h3 className="mt-4 text-2xl font-bold text-blush">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.comingSoon ? "Novas ideias e experiências estão ganhando forma. Em breve, mais um projeto por aqui." : project.description}
      </p>

      <div className="mt-6">
        {project.comingSoon ? (
          <Button disabled variant="outline" className="h-11 w-full rounded-full border-blush/30 bg-transparent text-blush disabled:opacity-60">
            <Code2 /> Em breve
          </Button>
        ) : (
          <Button asChild className="shine h-11 w-full rounded-full bg-blush text-blush-foreground transition-all hover:scale-[1.02] hover:bg-blush-deep active:scale-95">
            <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Ver código de ${project.title} no GitHub`}>
              <FaGithub /> Ver código <ArrowUpRight />
            </a>
          </Button>
        )}
      </div>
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
          <Button
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            className="shine h-auto w-80 max-w-full rounded-full bg-ink-raised py-3 text-lg font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-blush hover:text-blush-foreground hover:shadow-glow active:scale-95"
          >
            {showAll ? "Ver menos" : "Ver mais"}
          </Button>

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
