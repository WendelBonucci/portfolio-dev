# Wendell Bonucci · Portfólio

Portfólio profissional bilíngue com projetos, experiência, competências e contato.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zod, EmailJS e Biome.

## Desenvolvimento

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

## Organização

- src/data: dados profissionais e projetos (PT/EN).
- src/components/site: componentes compartilhados e páginas.
- src/app: rotas, metadados, sitemap, robots e API de contato.
- src/lib: validação e metadados.

## Contato

O modo existente usa NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID e NEXT_PUBLIC_EMAILJS_PUBLIC_KEY. Restrinja os domínios permitidos e configure proteção antiabuso no painel do EmailJS.

Modo servidor opcional: configure CONTACT_SERVER_MODE=true e EMAILJS_PRIVATE_KEY no ambiente do servidor, com acesso REST habilitado no EmailJS. EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID e EMAILJS_PUBLIC_KEY podem substituir as variáveis públicas. O modo servidor valida os dados, limita requisições por instância e não retorna credenciais ao navegador. O limite em memória não é distribuído; para produção com tráfego elevado, adote rate limiting persistente e CAPTCHA validado no servidor. O modo servidor exige novo build após alteração de ambiente. Nunca publique chaves privadas.

## Manutenção

Atualize src/data/profile.ts e src/data/projects.ts, revise o currículo PDF em public/file, confirme os links externos e execute os comandos de verificação antes de publicar. A política de privacidade deve refletir a operação real do formulário e serviços utilizados. A URL canônica está em src/data/profile.ts.
