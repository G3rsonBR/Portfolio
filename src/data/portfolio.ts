// Dados centralizados do portfólio
// Edite apenas este arquivo para atualizar seções

export const personal = {
  name: "",
  role: "",
  tagline: "",
  email: "",
  location: "",
  avatar: "/images/profile.jpg",
  socials: {
    github: "",
    linkedin: "",
    twitter: "",
  },
} as const;

export const skills: string[] = [];

export const projects: {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  image?: string;
}[] = [];

export const experience: {
  company: string;
  role: string;
  period: string;
  description: string;
}[] = [];
