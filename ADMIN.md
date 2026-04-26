# Admin da Landing Pediatria Pratica

## Rodar localmente

```bash
npm install
npm run dev
```

Landing publica:

```txt
http://127.0.0.1:5173/
```

Login do admin:

```txt
http://127.0.0.1:5173/login
```

Credenciais locais temporarias:

```txt
Usuario: admin
Senha: pediatria2026
```

Esses dados podem ser trocados por variaveis de ambiente:

```txt
VITE_ADMIN_USER
VITE_ADMIN_PASSWORD
```

Importante: esse login local e apenas uma protecao temporaria para teste e importacao. Em producao, o ideal e trocar por uma autenticacao real do Lovable Cloud/Auth.

## O que o admin edita

- Ativar/desativar qualquer dobra.
- Reordenar as dobras.
- Editar titulos, subtitulos, selos, botoes, links e video.
- Editar cores globais da landing.
- Editar cores especificas por dobra.
- Editar listas simples, rodape, depoimentos, FAQ, oferta, garantias, entregaveis e cards.
- Enviar imagens direto pelo computador, sem precisar colar URL.
- Adicionar galeria de imagens no celular do aplicativo; elas passam automaticamente a cada 3 segundos.
- Adicionar foto, nome e texto nos depoimentos.

## Onde ficam os dados

O conteudo padrao esta em:

```txt
src/data/landingContent.ts
```

O armazenamento local esta em:

```txt
src/lib/landingStore.ts
```

O login local esta em:

```txt
src/lib/authStore.ts
```

Hoje o admin salva no `localStorage`, ideal para testar localmente e subir o projeto para o Lovable. Quando o projeto estiver no Lovable Cloud, a troca principal deve acontecer no `landingStore.ts`: em vez de ler/salvar no `localStorage`, ele pode buscar e persistir o conteudo em uma tabela do banco.

## Sugestao de tabela no Lovable Cloud

```txt
landing_pages
- id
- slug
- content_json
- updated_at
```
