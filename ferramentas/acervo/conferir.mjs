// Confere o acervo: cada trecho russo precisa existir, palavra por palavra, no texto-fonte.
// Uso: npm.cmd run conferir
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const raiz = join(import.meta.dirname, '..', '..')
const acervo = join(raiz, 'src', 'conteudo', 'acervo')
const importar = (f) => import(pathToFileURL(f).href)
const { estados, ligacoes } = await importar(join(acervo, 'estados.ts'))
const { obras } = await importar(join(acervo, 'obras.ts'))

const passagens = []
for (const f of readdirSync(join(acervo, 'passagens'))) {
  for (const lista of Object.values(await importar(join(acervo, 'passagens', f)))) passagens.push(...lista)
}

// Remove só a marcação da página (notas de rodapé, língua estrangeira, itálico, negrito, espaço especial, acento de leitura), nunca palavras.
const limpar = (t) => t.replace(/<ref[^>]*\/>|<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/\{\{lang\|\w+\|([^{}]*)\}\}/g, '$1').replace(/'{2,}/g, '').replace(/&nbsp;|\u00a0/g, ' ').replace(/\u0301/g, '').replace(/\s+/g, ' ').trim()

const problemas = []
const ids = new Set()
for (const p of passagens) {
  const erro = (m) => problemas.push(`${p.id}: ${m}`)
  if (ids.has(p.id)) erro('identificação repetida')
  ids.add(p.id)
  for (const c of ['texto', 'original', 'obra', 'voz', 'traducao', 'justificativa']) if (!p[c]?.trim()) erro(`falta "${c}"`)
  const fonte = join(import.meta.dirname, 'fontes', p.fonte)
  if (!existsSync(fonte)) erro(`fonte não encontrada: ${p.fonte}`)
  else if (!limpar(readFileSync(fonte, 'utf8')).includes(limpar(p.original))) erro('o trecho russo não está na fonte, palavra por palavra')
  if (!obras[p.obra]) erro(`obra sem origem registrada em obras.ts: ${p.obra}`)
  const pesos = Object.entries(p.estados)
  for (const [e] of pesos) if (!estados[e]) erro(`estado desconhecido: ${e}`)
  if (!pesos.some(([, v]) => v === 3)) erro('nenhum estado central')
}
// Nenhum trecho pode repetir, nem em parte, o que outro já traz (blocos de 8 palavras).
const blocos = new Map()
for (const p of passagens) {
  const palavras = limpar(p.original).toLowerCase().match(/[а-яё]+/g)
  const repetidas = new Set()
  for (let i = 0; i + 8 <= palavras.length; i++) {
    const bloco = palavras.slice(i, i + 8).join(' ')
    const dona = blocos.get(bloco)
    if (dona && dona !== p.id) repetidas.add(dona)
    else blocos.set(bloco, p.id)
  }
  for (const r of repetidas) problemas.push(`${p.id}: repete parte de ${r}`)
}
const pares = new Set()
for (const { entre } of ligacoes) {
  const par = [...entre].sort().join('+')
  if (pares.has(par) || entre[0] === entre[1]) problemas.push(`ligação repetida ou inválida: ${par}`)
  pares.add(par)
}

console.log(`${passagens.length} passagens, ${Object.keys(estados).length} estados, ${ligacoes.length} ligações`)
for (const id of Object.keys(estados)) {
  const n = passagens.filter((p) => p.estados[id] === 3).length
  console.log(`  ${estados[id].nome}: central em ${n}, ${ligacoes.filter((l) => l.entre.includes(id)).length} ligações`)
}
if (problemas.length) { console.error('PROBLEMAS:\n' + problemas.join('\n')); process.exit(1) }
console.log('Tudo conferido.')
