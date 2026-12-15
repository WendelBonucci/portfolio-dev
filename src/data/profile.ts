export type Locale = "pt" | "en";
export const siteUrl = "https://wendellbonucci.vercel.app";
export const profile = {
  name: "Wendell Bonucci",
  github: "https://github.com/WendelBonucci",
  linkedin: "https://www.linkedin.com/in/wendell-bonucci-8b2aa237a/",
  resume: "/file/WendellOliveira.pdf",
  location: "Fortaleza, CE · Brasil",
};
export const localized = {
  pt: {
    role: "Desenvolvedor de Software Full Stack",
    headline: "Tecnologia que resolve problemas reais.",
    intro: "Desenvolvo aplicações web, sistemas de gestão e integrações inteligentes, unindo tecnologia, automação e processos empresariais.",
    about: "Sou desenvolvedor de software e estudante de Análise e Desenvolvimento de Sistemas. Minha trajetória combina desenvolvimento web, experiência com ERPs e gestão empresarial. Atualmente, trabalho com análise de dados e processos de migração de sistemas na Moura, enquanto aprofundo meus conhecimentos em Python, arquitetura de software e inteligência artificial.",
    aboutExtra: "Busco criar soluções úteis, sustentáveis e bem estruturadas, com atenção à experiência do usuário, à qualidade do código e às necessidades de cada negócio.",
    nav: ["Sobre", "Projetos", "Competências", "Experiência"],
    contact: "Contato", projects: "Ver projetos", resume: "Baixar currículo", skip: "Pular para o conteúdo",
    availability: "Fortaleza, Brasil · Aberto a oportunidades",
    services: [
      ["Aplicações web", "Sites institucionais, landing pages e interfaces responsivas orientadas à experiência do usuário."],
      ["Sistemas de gestão", "Soluções para organizar informações, apoiar operações e simplificar processos empresariais."],
      ["Automação e IA", "Integração de modelos de linguagem e automação de tarefas, com foco em aplicações práticas."]
    ],
    experience: [
      ["Jul 2026 — presente", "Administrador · Moura Serviços e Gestão Imobiliária", "Análise e conferência de dados, apoio à migração de registros entre sistemas SIAD e InformaKon e revisão de informações operacionais."],
      ["2025", "Desenvolvimento e ERP Sankhya", "Experiência com desenvolvimento e customização de soluções relacionadas ao ERP."],
      ["2024", "WordPress e integrações com Bling", "Primeiras experiências profissionais com desenvolvimento web, integrações e processos administrativos."],
      ["Formação atual", "Análise e Desenvolvimento de Sistemas · Wyden", "Graduação em andamento. Previsão de conclusão: dezembro de 2027."]
    ],
    skills: [
      ["Frontend", ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"]],
      ["Backend e dados", ["Node.js", "APIs REST", "Firebase", "PostgreSQL", "Oracle"]],
      ["Ferramentas", ["Git", "GitHub", "Vercel", "VS Code"]],
      ["Em aprofundamento", ["Python", "IA aplicada", "Arquitetura de software", "Segurança"]]
    ]
  },
  en: {
    role: "Full Stack Software Developer",
    headline: "Technology that solves real problems.",
    intro: "I build web applications, management systems and intelligent integrations, connecting technology, automation and business processes.",
    about: "I am a software developer and Systems Analysis and Development student. My background combines web development, ERP experience and business management. I currently work with data analysis and system migration processes at Moura while deepening my knowledge of Python, software architecture and artificial intelligence.",
    aboutExtra: "I aim to build useful, sustainable and well-structured solutions, with attention to user experience, code quality and business needs.",
    nav: ["About", "Projects", "Skills", "Experience"],
    contact: "Contact", projects: "Explore projects", resume: "Download résumé (PT)", skip: "Skip to content",
    availability: "Fortaleza, Brazil · Open to opportunities",
    services: [
      ["Web applications", "Institutional websites, landing pages and responsive, user-centered interfaces."],
      ["Management systems", "Solutions for organizing information, supporting operations and simplifying business processes."],
      ["Automation and AI", "Language model integrations and task automation focused on practical applications."]
    ],
    experience: [
      ["Jul 2026 — present", "Administrator · Moura Serviços e Gestão Imobiliária", "Data analysis and reconciliation, support for record migration between SIAD and InformaKon, and review of operational information."],
      ["2025", "Development and Sankhya ERP", "Experience with development and customization of ERP-related solutions."],
      ["2024", "WordPress and Bling integrations", "Early professional experience in web development, integrations and administrative processes."],
      ["Current education", "Systems Analysis and Development · Wyden", "Undergraduate degree in progress. Expected completion: December 2027."]
    ],
    skills: [
      ["Frontend", ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"]],
      ["Backend and data", ["Node.js", "REST APIs", "Firebase", "PostgreSQL", "Oracle"]],
      ["Tools", ["Git", "GitHub", "Vercel", "VS Code"]],
      ["Currently studying", ["Python", "Applied AI", "Software architecture", "Security"]]
    ]
  }
} as const;
export function basePath(locale: Locale) { return locale === "en" ? "/en" : ""; }
export function homePath(locale: Locale) { return basePath(locale) || "/"; }
