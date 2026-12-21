# O Subsolo

Biblioteca literária interativa inspirada nas obras de Fiódor Dostoiévski.

## Como abrir o site

1. Dê dois cliques em `Abrir O Subsolo.cmd`.
2. Uma janela escura será aberta, e o navegador mostrará o site.
3. Deixe a janela escura aberta enquanto usa o site.
4. Para encerrar, feche a janela escura.

Se o navegador não abrir sozinho, copie o endereço que aparece na janela escura (normalmente `http://localhost:5173`). Esse endereço só funciona no seu computador.

## Onde fica cada coisa

| Lugar | Para que serve |
|---|---|
| `src/conteudo/textos.ts` | Textos que aparecem no site |
| `src/conteudo/acervo/` | O mapa emocional, as passagens e o modo como são escolhidas |
| `src/paginas/` | As páginas |
| `src/componentes/cena/` | A descida: filmagem, neve, grão e textos sobre a cena |
| `src/componentes/leitura/` | Da pergunta à passagem |
| `src/componentes/estrutura/` | Cabeçalho, rodapé e organização da página |
| `src/componentes/interface/` | Peças reutilizáveis, como botões |
| `src/estilos/global.css` | Estilos gerais |
| `public/cena/` | As imagens da filmagem |
| `ferramentas/cena/` | O cenário e a câmera que geram as imagens. O site não precisa desta pasta para funcionar |
| `ferramentas/acervo/` | Os originais russos e os testes do acervo |
| `public/` | Imagens e ícones |
| `node_modules/` | Ferramentas instaladas. Não precisa mexer |

O título da aba e a descrição do site ficam em `index.html`.

## Comandos, para quando precisar

- `npm.cmd run dev`: abre o site durante o desenvolvimento.
- `npm.cmd run build`: procura erros e gera a versão final na pasta `dist`.
- `npm.cmd run conferir`: confere se os trechos russos estão iguais aos originais.
- `npm.cmd run testar`: testa a escolha das passagens.
- `npm.cmd run caderno`: refaz o `Caderno de leitura.html`.
- `npm.cmd run preview`: mostra a versão final.
