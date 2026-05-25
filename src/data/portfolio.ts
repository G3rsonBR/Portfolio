// Interfaces Section
export interface Personal {
  name: string;
  nickname: string;
  role: string;
  tagline: string;
  email: string;
  location: string;
  avatar: string;
  bio: string[];
  socials: {
    github: string;
    linkedin: string;
  };
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

// Data Section
export const personal: Personal = {
  name: "Gerson Lucas Silva Leite",
  nickname: "G3rsonBR",
  role: "Desenvolvedor Web Full Stack",
  tagline: "Criando soluções com tecnologia",
  email: "gersons.br13@gmail.com",
  location: "São Paulo, Brasil",
  avatar: "https://github.com/G3rsonBR.png",
  bio: [
    "Desenvolvedor e Analista de Sistemas apaixonado por tecnologia, Linux e soluções inteligentes.",
    "Tenho foco em desenvolvimento web, automações e otimização de sistemas, sempre buscando unir lógica, performance e experiência do usuário.",
    "Curioso por natureza, estou constantemente explorando novas ferramentas, frameworks e ideias — principalmente nas áreas de IA, software engineering e ambientes open source.",
    "Além da tecnologia, gosto de design minimalista, games, música e projetos que misturam criatividade com inovação.",
  ],
  socials: {
    github: "https://github.com/G3rsonBR",
    linkedin: "https://linkedin.com/in/G3rsonBR",
  },
};

export const skills: string[] = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
];

export const projects: Project[] = [
  {
    title: "Calipet",
    description: "Projeto desenvolvido no Instituto PROA (PROPROFISSÃO), projeto focado em alimentação de animais domésticos urbanos de forma caseira.",
    tags: ["React", "Node.js"],
    href: "https://calipet.vercel.app/",
    image: "/images/calipet_banner.png",
  },
];

export const experience: Experience[] = [
  {
    company: "Instituto PROA",
    role: "Desenvolvedor Web Full Stack",
    period: "02/2024 - 07/2024",
    description: "Atuação como Product Owner e desenvolvedor web para a criação da empresa Calipet.",
  },
  {
    company: "Grupo Multilaser",
    role: "Aprendiz de TI - Infraestrutura",
    period: "08/2024 - 01/2025",
    description: "Atuação em atividades de suporte técnico e manutenção de infraestrutura de TI.",
  },
  {
    company: "Grupo Multilaser",
    role: "Auxiliar de TI - Infraestrutura",
    period: "02/2025 - 01/2026",
    description: "Atuação em atividades de suporte técnico e manutenção de infraestrutura de TI.",
  },
  {
    company: "Grupo Multilaser",
    role: "Analista de TI - Suporte Sistemas",
    period: "02/2026 - Presente",
    description: "Prestação de suporte técnico e manutenção de sistemas, garantindo a continuidade operacional e a satisfação dos usuários.",
  },
];
