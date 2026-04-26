# Guia para subir no GitHub

## Subir o projeto fonte

Suba estes arquivos e pastas para o GitHub:

- `src/`
- `public/`
- `scripts/`
- `package.json`
- `package-lock.json`
- `vite.config.ts`
- `tsconfig.json`
- `eslint.config.js`
- `components.json`
- `wrangler.jsonc`
- `ADMIN.md`
- `DEPLOY.md`
- `landing-content.current.json`
- `LOVABLE_IMPLEMENTATION_PROMPT.md`
- `.gitignore`
- `.prettierignore`
- `.prettierrc`
- `bun.lockb`
- `bunfig.toml`

Nao suba:

- `node_modules/`
- `.wrangler/`
- `.tanstack/`
- `test-results/`
- arquivos `.log`
- `landing-content.local.json`

## Sobre a pasta `dist`

A pasta `dist/` esta pronta para publicar no Cloudflare Pages por upload manual, mas ela esta ignorada pelo Git porque e arquivo gerado.

Para gerar novamente:

```bash
npm install
npm run export:static
```

O script usa primeiro `landing-content.local.json`, se existir. Se nao existir, usa `landing-content.current.json`, que e a versao atual salva para o GitHub.

## Links locais

```bash
npm run dev -- --host 127.0.0.1 --port 5173
```

- Pagina: `http://127.0.0.1:5173/`
- Admin: `http://127.0.0.1:5173/admin`

Login do admin:

- Usuario: `admin`
- Senha: `pediatria2026`

