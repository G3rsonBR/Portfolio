# Portfolio — Next.js

## Comandos

```bash
pnpm dev        # dev server (Turbopack, localhost:3000)
pnpm build      # produção
pnpm lint       # ESLint (core-web-vitals + typescript)
```

Package manager é **pnpm** (v9, engine-strict). Não use npm/yarn.

## Estrutura

```
src/
  app/
    layout.tsx    # Root layout (Navbar + Footer globais)
    page.tsx      # Homepage — compõe sections
    globals.css   # Tema shadcn (oklch), Tailwind v4, dark mode
    blog/         # Rota /blog (futuro)
  components/
    layout/       # Navbar, Footer, ThemeToggle
    sections/     # Hero, About, Skills, Projects, Contact
    ui/           # shadcn/ui components (add com `pnpm dlx shadcn@latest add`)
  data/
    portfolio.ts  # Dados centralizados: personal, projects, skills, experience
  lib/
    utils.ts      # cn() = clsx + tailwind-merge
```

Path alias: `@/` → `./src/*`.

- Dados do portfólio ficam em `src/data/portfolio.ts` — editar só ali
- Seções da homepage em `src/components/sections/`, importam dados do `portfolio.ts`
- Componentes de layout (Navbar, Footer) em `src/components/layout/`

## Stack

- **Next.js** 16.2.6 (Turbopack em dev, App Router, RSC por padrão)
- **Tailwind CSS** v4 — usa `@import "tailwindcss"`, NÃO `@tailwind` directives
- **shadcn/ui** v4 (style: `radix-luma`) — instalar com `pnpm dlx shadcn@latest add <component>`
- **Radix UI** via pacote `radix-ui` monolítico — importar de `"radix-ui"`, não de pacotes `@radix-ui/*`
- **framer-motion** para animações
- **lucide-react** para ícones
- **tw-animate-css** para animações CSS via Tailwind

## Convenções

- `cn()` para combinar classes (Tailwind v4 + clsx)
- shadcn usa `data-slot` e `data-variant`/`data-size` em componentes
- Tema escuro via classe `.dark` no `<html>` — `@custom-variant dark (&:is(.dark *))`
- Variáveis CSS de tema em `globals.css` com `oklch()`

## Observado

- **Dark Reader** no navegador causa falsos positivos de hidratação em dev. Ignorar ou desativar para localhost.
- Sem test runner configurado — nenhum teste para rodar.
- Sem CI, pre-commit ou deploy configurado ainda.
- `.npmrc` com `engine-strict=true` — Node >=20 e pnpm >=9 obrigatórios.
- Usar `next/image` com `remotePatterns` configurado em `next.config.ts` para avatares externos.
- Tema minimalista neutro — **sem cores de acento**. Tudo grayscale via variáveis oklch com chroma 0.
- Seções alternam fundo: `bg-background` (default) e `bg-neutral-100 dark:bg-neutral-900`.
- Seções no desktop têm `min-h-screen`; no mobile apenas padding (`py-20`), exceto Hero com `min-h-[90dvh]`.

## Roadmap

### Fase 1 — Fundação (Layout & Tema)
1. ✅ Limpar fontes (Geist como `--font-sans`, remover Inter)
2. ✅ SEO global (`metadata`, `metadataBase`, Open Graph, JSON-LD)
3. ✅ ThemeToggle (sistema + manual + persistência localStorage)
4. ✅ Navbar responsiva (logo + seções + ThemeToggle, Sheet no mobile)
5. ✅ Footer (redes sociais, copyright)

### Fase 2 — Dados & Tipos
6. ✅ Tipar `src/data/portfolio.ts` (interfaces `Personal`, `Project`, `Skill`, `Experience`)
7. ✅ Popular com dados reais

### Fase 3 — Seções (Homepage)
8. ✅ Hero (typing effect entre name e nickname, CTAs com shadcn Button)
9. ✅ About (foto + bio centralizada, grid desktop)
10. ⬜ Skills (grid com ícones) — placeholder criado
11. ⬜ Projects (cards, tags, filtro) — placeholder criado
12. ⬜ Experience (timeline vertical) — placeholder criado
13. ⬜ Contact (email/form + redes) — placeholder criado

### Fase 4 — Animações & Experiência
14. ⬜ Scroll reveal com framer-motion (`useInView`)
15. ✅ Navegação suave entre seções (`scroll-smooth` no `<html>`)
16. ⬜ Loading states (skeleton/Suspense)

### Fase 5 — Performance & Acessibilidade
17. ✅ `next/image` otimizado (priority no Hero e About)
18. ⬜ Acessibilidade (roles, labels, skip-to-content)
19. ⬜ Bundle analysis (`@next/bundle-analyzer`)
20. ⬜ Lighthouse 100

### Fase 6 — Blog (futuro)
21. ⬜ Estrutura de posts (MDX ou CMS headless)
22. ⬜ Lista de posts com prévias
23. ⬜ Post individual com layout rico
