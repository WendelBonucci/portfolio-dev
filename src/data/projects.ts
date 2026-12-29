import type { Locale } from "./profile";
type Text = Record<Locale, string>;
export type Project = {
  slug: string; name: string; category: Text; summary: Text; detail: Text; features: Record<Locale, string[]>; tech: string[];
  image?: string; demo?: string; source?: string; status?: Text; featured?: boolean;
};
export const projects: Project[] = [
  {
    "slug": "axion-finance",
    "name": "Axion Finance",
    "category": {
      "pt": "Finanças pessoais e produtividade",
      "en": "Personal finance and productivity"
    },
    "summary": {
      "pt": "Painel de finanças pessoais que reúne contas, cartões e tarefas em uma única rotina.",
      "en": "A personal dashboard for bills, cards and tasks."
    },
    "detail": {
      "pt": "Quanto vai sobrar no fim do mês? Para responder a essa pergunta, desenvolvi uma visão que relaciona lançamentos, vencimentos e saldos por conta. O Firestore armazena os registros, e os gráficos em Recharts ajudam a comparar receitas e despesas no período escolhido. O quadro Kanban organiza as tarefas que acompanham esses compromissos.",
      "en": "I built Axion to answer a practical question: how much will be left at the end of the month? It connects transactions, due dates and account balances. Firestore stores the records, while Recharts helps users compare income and expenses over time. A Kanban board keeps related tasks in view."
    },
    "features": {
      "pt": [
        "Saldo diário por conta",
        "Contas a pagar e a receber",
        "Cartões e tarefas em Kanban"
      ],
      "en": [
        "Daily balances by account",
        "Bills and receivables",
        "Cards and Kanban tasks"
      ]
    },
    "tech": [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Recharts",
      "Zustand"
    ],
    "image": "/imagesProjects/axionpage.png",
    "demo": "https://axionfinance-page.vercel.app/",
    "source": "https://github.com/WendelBonucci/axion-finance",
    "featured": true
  },
  {
    "slug": "moura-urbanismo",
    "name": "Moura Urbanismo",
    "category": {
      "pt": "Plataforma imobiliária · projeto pessoal",
      "en": "Real estate platform · personal project"
    },
    "summary": {
      "pt": "Catálogo imobiliário com busca por região e atendimento inicial pela assistente MIA.",
      "en": "A property catalog with regional browsing and AI support from MIA."
    },
    "detail": {
      "pt": "Criei uma proposta independente para a Moura Urbanismo que aproxima a pesquisa de empreendimentos do atendimento comercial. A navegação organiza as opções por região e leva o visitante aos detalhes de cada empreendimento. A MIA usa a integração com a Groq para responder a dúvidas frequentes antes do contato com a equipe.",
      "en": "I designed an independent concept for Moura Urbanismo that connects property discovery with sales inquiries. Visitors browse developments by region and explore individual listings. MIA uses Groq to answer common questions before visitors contact the team."
    },
    "features": {
      "pt": [
        "Empreendimentos por região",
        "Atendimento com a MIA",
        "Formulários de contato e candidatura"
      ],
      "en": [
        "Regional listings",
        "MIA assistant",
        "Contact and job application forms"
      ]
    },
    "tech": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Groq"
    ],
    "image": "/imagesProjects/moura.png",
    "demo": "https://moura-peach.vercel.app/",
    "source": "https://github.com/WendelBonucci/moura",
    "featured": true
  },
  {
    "slug": "cheiva-cakes",
    "name": "Cheiva Cake’s",
    "category": {
      "pt": "E-commerce · confeitaria",
      "en": "E-commerce · bakery"
    },
    "summary": {
      "pt": "Cardápio digital com busca por sabor, sacola persistente e encomendas pelo WhatsApp.",
      "en": "A searchable bakery menu with a persistent shopping bag and WhatsApp ordering."
    },
    "detail": {
      "pt": "Desenvolvi um fluxo de encomenda que permite escolher produtos sem criar conta. A busca com Fuse.js aceita pequenas variações de escrita. O navegador guarda favoritos e quantidades, e a sacola prepara uma mensagem com itens, subtotal e observações para a confeitaria confirmar o pedido.",
      "en": "I built a guest ordering flow with Fuse.js search that tolerates spelling variations. The browser saves favorites and quantities. The bag prepares a WhatsApp message with items, subtotal and notes for the bakery to confirm."
    },
    "features": {
      "pt": [
        "Filtros por categoria",
        "Favoritos e sacola local",
        "Resumo de encomenda pelo WhatsApp"
      ],
      "en": [
        "Category filters",
        "Local favorites and bag",
        "WhatsApp order summary"
      ]
    },
    "tech": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firestore",
      "Fuse.js"
    ],
    "image": "/imagesProjects/cheivacake.png",
    "demo": "https://cheiva-cake-s.vercel.app/",
    "source": "https://github.com/WendelBonucci/cheiva-cake-s",
    "featured": true
  },
  {
    "slug": "consultoria-lareska",
    "name": "Consultoria Lareska",
    "category": {
      "pt": "Portfólio profissional",
      "en": "Professional portfolio"
    },
    "summary": {
      "pt": "Site de consultoria esportiva que apresenta a personal trainer Lareska e orienta novos alunos até o contato.",
      "en": "A coaching website introducing personal trainer Lareska and guiding prospective clients to an inquiry."
    },
    "detail": {
      "pt": "Organizei a apresentação da profissional e dos serviços em uma sequência pensada para quem conhece a consultoria pelo celular. As imagens aparecem antes dos textos em telas pequenas, e o menu lateral facilita o acesso à página de contato. O formulário utiliza EmailJS para encaminhar as mensagens.",
      "en": "I designed the coaching pages for prospective clients browsing on a phone. Images precede the copy on small screens, a side menu provides quick access to the contact page, and EmailJS routes inquiries from the form."
    },
    "features": {
      "pt": [
        "Perfil profissional",
        "Menu lateral no celular",
        "Contato por formulário"
      ],
      "en": [
        "Trainer profile",
        "Mobile side navigation",
        "Inquiry form"
      ]
    },
    "tech": [
      "Next.js",
      "React",
      "JavaScript",
      "CSS Modules",
      "EmailJS"
    ],
    "image": "/imagesProjects/teamLare.png",
    "demo": "https://consultoria-ls.vercel.app/",
    "featured": false
  },
  {
    "slug": "nextsolve",
    "name": "NextSolve",
    "category": {
      "pt": "Site institucional",
      "en": "Institutional website"
    },
    "summary": {
      "pt": "Site institucional que apresenta a marca e os serviços digitais da NextSolve.",
      "en": "A corporate website showcasing NextSolve’s brand and digital services."
    },
    "detail": {
      "pt": "Estruturei a página para que o visitante possa identificar os serviços da NextSolve e iniciar uma conversa sobre seu projeto. Componentes em React mantêm a apresentação consistente entre seções, enquanto o layout responsivo adapta a leitura a diferentes telas.",
      "en": "I organized the site around service discovery and project inquiries. Reusable React components keep sections consistent, while responsive layouts adapt the content to different screens."
    },
    "features": {
      "pt": [
        "Apresentação dos serviços",
        "Identidade visual da marca",
        "Contato comercial"
      ],
      "en": [
        "Service overview",
        "Brand identity",
        "Business inquiries"
      ]
    },
    "tech": [
      "Next.js",
      "React",
      "Framer Motion",
      "EmailJS"
    ],
    "image": "/imagesProjects/nextsolve.png",
    "demo": "https://www.nextsolve.com.br/",
    "featured": false
  },
  {
    "slug": "task-manager",
    "name": "Task Manager",
    "category": {
      "pt": "Página de produto",
      "en": "Product landing page"
    },
    "summary": {
      "pt": "Página de apresentação de uma ferramenta de produtividade para equipes.",
      "en": "A landing page introducing a team productivity tool."
    },
    "detail": {
      "pt": "Organizei a apresentação do Task Manager em torno de uma pergunta: como a ferramenta ajuda a acompanhar o trabalho da equipe? A página combina exemplos da interface com textos curtos sobre o produto. Usei TypeScript para estruturar os componentes e Tailwind CSS para ajustar a hierarquia visual entre desktop e celular.",
      "en": "I structured the Task Manager landing page around how teams can track their work. Interface previews sit alongside concise product explanations. TypeScript defines the components and Tailwind CSS adapts the visual hierarchy across desktop and mobile."
    },
    "features": {
      "pt": [
        "Demonstração da interface",
        "Apresentação de recursos",
        "Layout adaptável"
      ],
      "en": [
        "Interface previews",
        "Feature overview",
        "Responsive layout"
      ]
    },
    "tech": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "image": "/imagesProjects/taskmanager.png",
    "demo": "https://taskmanager-page.vercel.app/",
    "featured": false
  },
  {
    "slug": "checklist",
    "name": "Checklist",
    "category": {
      "pt": "Cadastro de pessoas",
      "en": "Contact management"
    },
    "summary": {
      "pt": "Aplicação em React para cadastrar, listar e remover pessoas durante a sessão.",
      "en": "A React app for adding, listing and removing people during a session."
    },
    "detail": {
      "pt": "Usei este projeto para explorar formulários controlados em React. O componente verifica o preenchimento de nome, idade e e-mail antes de incluir uma pessoa na lista. O estado local atualiza a interface a cada inclusão ou remoção, e os estilos ficam isolados com CSS Modules.",
      "en": "I used this project to explore controlled React forms. The component checks that name, age and email are filled in before adding a person. Local state updates the list after each addition or removal, and CSS Modules scope the styles."
    },
    "features": {
      "pt": [
        "Formulário controlado",
        "Verificação de campos obrigatórios",
        "Lista em memória"
      ],
      "en": [
        "Controlled form",
        "Required field checks",
        "In-memory list"
      ]
    },
    "tech": [
      "Next.js",
      "React",
      "JavaScript",
      "CSS Modules"
    ],
    "image": "/imagesProjects/checklistatual.png",
    "demo": "https://checklist-ten-chi.vercel.app/",
    "featured": false
  },
  {
    "slug": "syntherra-code",
    "name": "Syntherra Code",
    "category": {
      "pt": "Plataforma educacional",
      "en": "Educational platform"
    },
    "summary": {
      "pt": "Biblioteca gratuita de trilhas de estudo em Front-End, Back-End e Design Gráfico, com guias e listas interativas.",
      "en": "A free library of Front-End, Back-End and Graphic Design learning paths, with guides and interactive checklists."
    },
    "detail": {
      "pt": "O Syntherra Code nasceu como uma comunidade de estudantes criada durante a faculdade. A versão 2.0 preserva seus materiais de estudo em uma interface responsiva e acessível. As trilhas oferecem guias para download e listas de atividades com progresso salvo localmente, sem cadastro ou banco de dados.",
      "en": "Syntherra Code began as a student community founded during college. Version 2.0 preserves its learning materials in a responsive, accessible interface. Learning paths provide downloadable guides and activity checklists whose progress is saved locally, without sign-up or a database."
    },
    "features": {
      "pt": [
        "Trilhas de Front-End, Back-End e Design Gráfico",
        "Guias para download e listas de estudos interativas",
        "Progresso salvo localmente no navegador"
      ],
      "en": [
        "Front-End, Back-End and Graphic Design learning paths",
        "Downloadable guides and interactive study checklists",
        "Progress saved locally in the browser"
      ]
    },
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "GSAP",
      "Lucide"
    ],
    "image": "/imagesProjects/syntherra.png",
    "demo": "https://site-syntherra-code-page.vercel.app/",
    "source": "https://github.com/WendelBonucci/Site-SyntherraCode-Page",
    "featured": false
  }
];
export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
