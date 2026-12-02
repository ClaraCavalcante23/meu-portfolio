import hiperFilmesPreview from "@/assets/hiper-filmes-tela.webp.asset.json";

// Edite aqui suas informações pessoais
export const profile = {
  firstName: "Clara",
  name: "Clara Cavalcante",
  initials: ["C", "C"],
  role: "Desenvolvedora Full Stack",
  email: "clarawork2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/maria-clara-cavalcante-costa-757862225/",
  github: "https://github.com/ClaraCavalcante23",
};

export const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre-mim", label: "Sobre mim" },
  { href: "#projetos", label: "Projetos" },
  { href: "#habilidades", label: "Habilidades" },
];

export const aboutParagraphs = [
  "Meu contato com a tecnologia começou muito antes de eu pensar em transformá-la em uma profissão. Desde cedo, os computadores e os jogos digitais despertavam minha curiosidade. O que inicialmente era apenas uma forma de diversão acabou se tornando um interesse cada vez maior por entender o universo tecnológico.",
  "Foi esse interesse que me levou a escolher Análise e Desenvolvimento de Sistemas. Hoje, estou construindo minha trajetória na programação, explorando novas tecnologias e desenvolvendo minhas habilidades com o objetivo de me tornar uma desenvolvedora Full Stack.",
];

// Troque "comingSoon: true" por false e preencha title/link quando o projeto estiver pronto
export const projects = [
  {
    id: 1,
    title: "Hiper Filmes",
    comingSoon: false,
    image: hiperFilmesPreview.url,
    description: "Meu primeiro projeto! Catálogo de filmes com busca, categorias e detalhes de cada título.",
    technologies: ["React", "TypeScript", "CSS"],
    link: "https://github.com/ClaraCavalcante23/Hiper-Filmes",
  },
  { id: 2, title: "Projeto 2", comingSoon: true },
  { id: 3, title: "Projeto 3", comingSoon: true },
  { id: 4, title: "Projeto 4", comingSoon: true },
  { id: 5, title: "Projeto 5", comingSoon: true },
  { id: 6, title: "Projeto 6", comingSoon: true },
];
