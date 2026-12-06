# Tópicos para a defesa técnica (não ler texto pronto)

Antes: instale as dependências, abra o site com Live Server e o GitHub na tag, compare a página com o Stitch. Mostre navegação, desktop e mobile (DevTools), menu e modal. Para cada ID, explique com suas palavras o conceito, motivo no projeto, anatomia do código e o que acontece se tirar. Use o mapa para localizar as linhas; desfaça os testes no final.

| ID | Conceito e motivação | O que mostrar / teste |
|---|---|---|
| 02 | Materialize divide uma linha em 12 colunas; catálogo usa 12 no celular, 6 a partir de 601px, 4 a partir de 993px. | `servicos.html`: `row` e `col s12 m6 l4`. Remova `l4` no desktop; observe a largura. Confirme que a folha é a gerada da biblioteca. |
| 03 | Flexbox próprio alinha marca, navegação e botão no cabeçalho. | `main.scss`: `header > div`; desligue `display: flex` no DevTools. Mostre a versão mobile e as regras de adaptação. |
| 04 | Componentes prontos: botão tem estilo da biblioteca, sidenav/modal têm comportamento JS. | `btn waves-effect` em `index.html`; `M.Sidenav.init` e `M.Modal.init` em `main.js`. Abra menu no mobile e modal Cancelar no histórico. Temporariamente comente a inicialização e recarregue. |
| 05 | `rem` acompanha o tamanho de fonte raiz; `espaco(n)` retorna rem. | `main.scss`: padding do catálogo e `gap`. Desligue padding no DevTools e compare. |
| 06 | Tokens documentados viram cores/fontes reutilizadas, evitando valores diferentes por tela. | Compare `DESIGN.md`, `_tokens.scss`, `:root` e `stitch-source.css`; altere `--cor-acao` temporariamente para ver botões. Compare com o documento técnico original. |
| 07 | Sass gera CSS comum: variáveis guardam decisões, mixin reutiliza regras, função calcula valores. | `_mixins.scss`: `painel` e `espaco`; `main.scss`: dois `@include` e vários `m.espaco()`. Alterar o fundo de um token, recompilar e comparar. |
| 08 | `clamp(mínimo, preferido, máximo)` limita o tamanho do título. | `main.scss`: título de 2rem a 3,5rem; redimensione o navegador e desative a regra. |
| 09 | `object-fit: cover` preserva proporção e preenche o quadro cortando o excedente. | `.foto-adaptavel`, imagem dos cards. Desative cover, compare. As classes Tailwind `object-cover` também aplicam cover; desative ambas para provar o efeito. |
| 10 | WebP reduz tamanho, `srcset` informa opções de largura, `sizes` indica largura esperada. | `servicos.html`: imagem de lavagem e arquivos small/large. DevTools Network, Img, Disable cache, recarregar mobile/desktop e observar a seleção e o peso. |
| 15 | NPM instala versões registradas em `package.json`; não se versiona `node_modules`. | Mostre dependência Materialize e dependências de desenvolvimento, `npm install` e `npm run css:build`. |
| 16 | Git registra alterações por commits; tag fixa versão da entrega; gitignore exclui dependências. | `.gitignore`, histórico real do repositório e tag. `git status` limpo no final. |

A regra da disciplina exige explicar cada ID de fato. Não marque um ID que não foi testado. Para o ID 06, use o documento técnico da Entrega 1 e confirme que os tokens coincidem. Para o ID 16, este ZIP não cria histórico ou tag; faça isso no repositório real.
