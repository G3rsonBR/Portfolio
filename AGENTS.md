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
  app/          # App Router (layout.tsx, page.tsx, globals.css)
  components/
    ui/         # shadcn/ui components (apenas Button no momento)
  lib/
    utils.ts    # cn() = clsx + tailwind-merge
```

Path alias: `@/` → `./src/*`.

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
