# Deploy no Cloudflare Workers

Use estes comandos a partir da pasta do projeto:

```powershell
cd "c:\Users\Rodrigo\Documents\Pediatria Facil\Pediatria prática\page-helper-main\page-helper-main"
npm run cf:login
npm run deploy
```

O primeiro comando abre o login da Cloudflare no navegador. Depois que autorizar, rode `npm run deploy`.

Ao finalizar, o Wrangler vai mostrar uma URL parecida com:

```text
https://pediatria-pratica-preview.<seu-subdominio>.workers.dev
```

Esse é o link para enviar ao cliente.

Para publicar novas alterações depois:

```powershell
npm run deploy
```
