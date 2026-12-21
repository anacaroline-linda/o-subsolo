// Gera "Caderno de leitura.html", para ler e avaliar as passagens com calma.
// Uso: npm.cmd run caderno
import { readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const raiz = join(import.meta.dirname, '..', '..')
const acervo = join(raiz, 'src', 'conteudo', 'acervo')
const importar = (f) => import(pathToFileURL(f).href)
const { estados } = await importar(join(acervo, 'estados.ts'))
const { obras } = await importar(join(acervo, 'obras.ts'))
const passagens = []
for (const f of readdirSync(join(acervo, 'passagens'))) for (const l of Object.values(await importar(join(acervo, 'passagens', f)))) passagens.push(...l)

const e = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const forca = { 1: 'contida', 2: 'viva', 3: 'extrema' }

const artigo = (p, n) => {
  const nomes = (teste) => Object.keys(p.estados).filter((k) => teste(p.estados[k])).map((k) => estados[k].nome)
  const outros = nomes((v) => v < 3).map((x) => x.toLowerCase())
  const lugar = [p.parte, p.capitulo && (/^[IVX]+$/.test(p.capitulo) ? `capítulo ${p.capitulo}` : p.capitulo)].filter(Boolean).join(', ')
  return `<article id="p${n}"><p class="n">${n}</p><blockquote>${e(p.texto)}</blockquote>
<p class="r">${e(p.voz)}.${lugar ? ` ${e(lugar)}.` : ''}</p>
<p><b>${nomes((v) => v === 3).join(' e ')}</b>${outros.length ? `, com ${outros.join(', ')}` : ''} · intensidade ${forca[p.intensidade]}</p>
<p>${e(p.justificativa)}</p><details><summary>Original russo</summary><p lang="ru">${e(p.original)}</p></details></article>`
}

let total = 0
/** Numera de 1 em diante e agrupa por obra. */
const secao = (lista) => {
  let n = 0
  const grupos = Object.entries(obras).map(([obra, o]) => ({ obra, o, itens: lista.filter((p) => p.obra === obra).map((p) => [p, ++n]) })).filter((g) => g.itens.length)
  total += n
  const faixa = (g) => (g.itens.length > 1 ? `${g.itens[0][1]} a ${g.itens.at(-1)[1]}` : g.itens[0][1])
  return {
    indice: `<ul>${grupos.map((g) => `<li><a href="#p${g.itens[0][1]}">${g.obra}</a> <span>${faixa(g)}</span></li>`).join('')}</ul>`,
    corpo: grupos.map((g) => `<h2>${g.obra}</h2><p class="r">${g.o.original}, ${g.o.ano}. Fonte do russo: Wikisource. ${g.o.edicao}.</p>` + g.itens.map(([p, k]) => artigo(p, k)).join('')).join(''),
  }
}

const novas = passagens.filter((p) => p.situacao === 'em-avaliacao')
const aprovadas = passagens.filter((p) => p.situacao === 'aprovada')
const s = secao(novas.length ? novas : aprovadas)
if (novas.length) total += aprovadas.length

writeFileSync(join(raiz, 'Caderno de leitura.html'), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Caderno de leitura</title>
<style>body{background:#0e0c0b;color:#e9dfca;font:16px/1.65 "Segoe UI",sans-serif;max-width:42rem;margin:auto;padding:3rem 1.25rem 6rem}
h1,h2,blockquote{font-family:Garamond,Georgia,serif;font-weight:400}h1{font-size:2.6rem;margin:0}h2{font-size:1.9rem;line-height:1.2;margin:5rem 0 .5rem}
article{padding:2rem 0;border-top:1px solid #3a2a20}h2+.r{margin:0 0 1.5rem;font-size:.95rem}.n{color:#a8926a;margin:0}blockquote{font-size:1.4rem;line-height:1.5;margin:.5rem 0 1rem;white-space:pre-line}
.r,details{color:#b8ab93}b{color:#d39a55;font-weight:500}summary{cursor:pointer}ul{list-style:none;padding:0;margin:2rem 0}li{display:flex;justify-content:space-between;gap:1rem;padding:.35rem 0;border-top:1px solid #3a2a20}a{color:inherit}li span{color:#a8926a;white-space:nowrap}</style>
<h1>Caderno de leitura</h1><p>${novas.length ? `${novas.length} passagens novas, em avaliação. As ${aprovadas.length} já aprovadas não aparecem aqui.` : `${aprovadas.length} passagens aprovadas.`} Para comentar, use o número de cada uma.</p>
<p>O texto russo está em domínio público, porque Dostoiévski morreu em 1881. As traduções foram feitas para este projeto, direto do russo, sem usar nenhuma tradução publicada.</p>
${s.indice}${s.corpo}</html>`)
console.log(`Caderno pronto: ${novas.length} em avaliação, ${aprovadas.length} aprovadas.`)
if (total !== passagens.length) { console.error('Alguma obra ficou de fora do caderno.'); process.exit(1) }
