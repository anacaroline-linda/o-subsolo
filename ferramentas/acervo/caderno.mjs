// Gera "Caderno de leitura.html", para ler e avaliar as passagens com calma.
// Uso: npm.cmd run caderno
import { readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const raiz = join(import.meta.dirname, '..', '..')
const acervo = join(raiz, 'src', 'conteudo', 'acervo')
const importar = (f) => import(pathToFileURL(f).href)
const { estados } = await importar(join(acervo, 'estados.ts'))
const passagens = []
for (const f of readdirSync(join(acervo, 'passagens'))) for (const l of Object.values(await importar(join(acervo, 'passagens', f)))) passagens.push(...l)

const ordem = ['Memórias do Subsolo', 'Noites Brancas', 'Crime e Castigo', 'Os Irmãos Karamázov', 'Uma Criatura Dócil', 'O Sonho de um Homem Ridículo']
const e = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const forca = { 1: 'contida', 2: 'viva', 3: 'extrema' }
let n = 0
const corpo = ordem.map((obra) => `<h2>${obra}</h2>` + passagens.filter((p) => p.obra === obra).map((p) => {
  const centrais = Object.keys(p.estados).filter((k) => p.estados[k] === 3).map((k) => estados[k].nome)
  const outros = Object.keys(p.estados).filter((k) => p.estados[k] < 3).map((k) => estados[k].nome.toLowerCase())
  return `<article><p class="n">${++n}</p><blockquote>${e(p.texto)}</blockquote>
<p class="r">${e(p.voz)}. ${[p.parte, `cap. ${p.capitulo}`].filter(Boolean).join(', ').replace(/cap\. (?=Primeira|Segunda|Terceira|A manhã)/, '')}.</p>
<p><b>${centrais.join(' e ')}</b>${outros.length ? `, com ${outros.join(', ')}` : ''} · intensidade ${forca[p.intensidade]}</p>
<p>${e(p.justificativa)}</p><details><summary>Original russo</summary><p lang="ru">${e(p.original)}</p></details></article>`
}).join('')).join('')

writeFileSync(join(raiz, 'Caderno de leitura.html'), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Caderno de leitura</title>
<style>body{background:#0e0c0b;color:#e9dfca;font:16px/1.65 "Segoe UI",sans-serif;max-width:42rem;margin:auto;padding:3rem 1.25rem 6rem}
h1,h2,blockquote{font-family:Garamond,Georgia,serif;font-weight:400}h1{font-size:2.6rem;margin:0}h2{font-size:1.9rem;margin:5rem 0 1rem}
article{padding:2rem 0;border-top:1px solid #3a2a20}.n{color:#a8926a;margin:0}blockquote{font-size:1.4rem;line-height:1.5;margin:.5rem 0 1rem}
.r,details{color:#b8ab93}b{color:#d39a55;font-weight:500}summary{cursor:pointer}</style>
<h1>Caderno de leitura</h1><p>${passagens.length} passagens do acervo piloto. Para comentar, use o número de cada uma.</p>${corpo}</html>`)
console.log(`Caderno pronto: ${n} passagens.`)
if (n !== passagens.length) { console.error('Alguma obra ficou de fora do caderno.'); process.exit(1) }
