import { useState } from "react";
import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaReact } from "react-icons/fa";

const skills = [
  { name: "HTML", Icon: FaHtml5, description: "Linguagem de marcação que estrutura o conteúdo das páginas web." },
  { name: "CSS", Icon: FaCss3Alt, description: "Estilização das páginas: cores, layouts, animações e responsividade." },
  { name: "JavaScript", Icon: FaJs, description: "Linguagem que traz interatividade e lógica para as aplicações web." },
  { name: "React", Icon: FaReact, description: "Biblioteca JavaScript para criar interfaces com componentes reutilizáveis." },
  { name: "Git", Icon: FaGitAlt, description: "Controle de versão para acompanhar e organizar as mudanças no código." },
  { name: "GitHub", Icon: FaGithub, description: "Plataforma para hospedar repositórios e colaborar em projetos." },
];

export default function Skills() {
  const [active, setActive] = useState(null);

  return (
    <section id="habilidades" className="bg-ink-soft py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-pixel text-5xl text-foreground md:text-6xl">Habilidades</h2>

        <div className="mt-16 grid items-start gap-12 md:grid-cols-2">
          <ul className="grid grid-cols-3 gap-6 sm:gap-10">
            {skills.map((skill) => (
              <li key={skill.name}>
                <button
                  onMouseEnter={() => setActive(skill)}
                  onFocus={() => setActive(skill)}
                  onMouseLeave={() => setActive(null)}
                  onBlur={() => setActive(null)}
                  aria-label={skill.name}
                  className="shine group flex aspect-square w-full items-center justify-center rounded-3xl bg-tile text-6xl text-ink-raised transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:bg-blush hover:shadow-glow active:scale-95 sm:text-7xl"
                >
                  <skill.Icon className="relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                </button>
              </li>
            ))}
          </ul>

          <div className="min-h-40 text-2xl leading-relaxed text-foreground">
            {active ? (
              <>
                <h3 className="font-pixel text-3xl text-blush">{active.name}</h3>
                <p className="mt-4">{active.description}</p>
              </>
            ) : (
              <p className="text-muted-foreground">
                /* Passe o mouse por cima de alguma habilidade para ler a descrição */
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
