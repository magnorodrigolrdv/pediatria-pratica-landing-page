# Prompt para enviar ao Lovable

Use este projeto como referencia e implemente exatamente as funcionalidades abaixo na landing page do Pediatria Facil.

Escopo obrigatorio: a implementacao deve ser feita somente neste projeto da landing page do Pediatria Facil no Lovable Cloud. Nao criar outro projeto, nao alterar outros produtos, apps ou paginas fora desta landing page. Todo o trabalho deve ficar restrito a esta landing page e ao admin/conteudo relacionado a ela.

## Conteudo atual

Use o arquivo `landing-content.current.json` como a versao atual do conteudo editado no admin. Ele deve ser tratado como o estado atual da pagina.

## Funcionalidades implementadas

1. Header de marca no inicio da pagina
   - Inserir o icone `public/icone-pezinho.png`.
   - Exibir somente o texto `Pediatria Facil`.
   - Nao exibir subtitulo no header.

2. Video da hero
   - No mobile, o video deve aparecer como card com thumbnail do YouTube.
   - Ao clicar, abrir modal em tela maior com iframe do YouTube.
   - Ter botao `X` para fechar e voltar para a pagina.
   - Fechar tambem pelo fundo do modal e pela tecla `Escape`.
   - Ao fechar, remover o iframe para parar o video.

3. Thumbnail do video
   - Para URL `https://www.youtube.com/embed/jW5qQHmOnDM`, usar thumbnail `https://img.youtube.com/vi/jW5qQHmOnDM/hqdefault.jpg`.
   - O botao/card do video deve mostrar a thumbnail e o play por cima.

4. Galeria no celular
   - As imagens dentro do mockup do telefone devem alternar automaticamente.
   - Intervalo aproximado: 3 segundos.
   - Deve funcionar tambem na versao estatica publicada.

5. Destaque editavel para dizeres da marca
   - Criar controle no admin para os dizeres:
     - `Pediatria Facil`
     - `Pediatria Fácil`
     - `Pediatria Pratica`
     - `Pediatria Prática`
   - Permitir editar:
     - lista de frases/dizeres que recebem o estilo;
     - cor;
     - negrito;
     - italico;
     - sublinhado;
     - piscar leve ligado/desligado.
   - O destaque deve funcionar em qualquer texto da landing onde as frases aparecerem.
   - A busca deve respeitar maiusculas/minusculas de forma flexivel.

6. Controle por dobra
   - Em cada dobra/secao do admin, adicionar um checkbox:
     - `Destaque dos dizeres ativo`
     - `Destaque dos dizeres desligado`
   - Quando desligado, aquela dobra nao deve aplicar o destaque nas frases, mesmo que a configuracao global esteja ativa.

7. Piscar leve
   - Quando ligado, aplicar animacao `brandPhraseBlink`.
   - Duracao: `1.25s`.
   - Opacidade deve variar de aproximadamente `1` ate `0.12`.
   - Usar um brilho leve no meio da animacao.
   - Respeitar `prefers-reduced-motion: reduce` desligando a animacao.

8. Exportacao estatica
   - Criar script `npm run export:static`.
   - O script deve gerar uma pasta `dist/` pronta para upload manual no Cloudflare Pages.
   - A exportacao deve incorporar o conteudo atual do admin.
   - A exportacao deve funcionar sem backend/admin na versao publicada.
   - A versao estatica precisa manter:
     - modal do video;
     - thumbnail;
     - galeria rotativa;
     - destaque dos dizeres;
     - controle por dobra ja refletido no HTML exportado.

## Arquivos principais alterados/criados

- `src/data/landingContent.ts`
- `src/lib/landingStore.ts`
- `src/components/admin/AdminPage.tsx`
- `src/components/admin/admin.css`
- `src/components/landing/LandingPage.tsx`
- `src/pages-imported/pediatria-pratica.css`
- `vite.config.ts`
- `scripts/export-static.mjs`
- `landing-content.current.json`
- `public/icone-pezinho.png`

## Validacoes esperadas

Depois de implementar, validar:

- `npm run build` deve passar.
- Admin deve abrir em `/admin`.
- A pagina deve abrir em `/`.
- O preview do admin deve piscar quando `Piscar leve` estiver ativo.
- A landing deve destacar `Pediatria Facil/Fácil` e `Pediatria Pratica/Prática`.
- Ao desligar o destaque em uma dobra, essa dobra deve ficar sem spans `.pp-brand-phrase`.
- No mobile, o video deve abrir em modal e fechar corretamente.
- Na `dist`, tudo acima deve continuar funcionando.
