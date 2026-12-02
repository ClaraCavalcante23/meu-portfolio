import hiperFilmesPreview from "@/assets/hiper-filmes-preview.webp.asset.json";

// Edite aqui suas informações pessoais
export const profile = {
  firstName: "Clara",
  name: "Clara Cavalcante",
  initials: ["C", "C"],
  role: "Desenvolvedora Full Stack",
  email: "seuemail@exemplo.com",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
};

export const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre-mim", label: "Sobre mim" },
  { href: "#projetos", label: "Projetos" },
  { href: "#habilidades", label: "Habilidades" },
];

export const aboutParagraphs = [
  "Meu nome é Clara Cavalcante e sou apaixonada por tecnologia. Escreva aqui como foi seu primeiro contato com programação e o que te fez escolher o desenvolvimento web.",
  "Hoje trabalho com tecnologias de Front-end e Back-end. Conte aqui o que você gosta de criar, seus interesses e o que está estudando no momento.",
];

// Troque "comingSoon: true" por false e preencha title/link quando o projeto estiver pronto
export const projects = [
  {
    id: 1,
    title: "Hiper Filmes",
    comingSoon: false,
    image: hiperFilmesPreview.url,
    description: "Catálogo de filmes com busca, categorias e detalhes de cada título, integrado a uma API.",
    technologies: ["React", "TypeScript", "CSS"],
    link: "https://github.com/ClaraCavalcante23/Hiper-Filmes",
  },
  { id: 2, title: "Projeto 2", comingSoon: true },
  { id: 3, title: "Projeto 3", comingSoon: true },
  { id: 4, title: "Projeto 4", comingSoon: true },
  { id: 5, title: "Projeto 5", comingSoon: true },
  { id: 6, title: "Projeto 6", comingSoon: true },
];
