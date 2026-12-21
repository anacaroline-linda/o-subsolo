// Fotografa a cena e grava as imagens usadas pelo site.
// Uso: node ferramentas/cena/filmar.mjs <pasta> <largura> <altura> <amostras> <momentos> [variação das velas]
//   momentos: "seq:97" para a sequência inteira, "seq:97:0-24" para um trecho, ou "0,0.5,1" para fotos avulsas
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [pasta, larg, alt, amostras, momentos, chama = '0'] = process.argv.slice(2)
mkdirSync(pasta, { recursive: true })
let fotos
if (momentos.startsWith('seq:')) {
  const [, total, trecho] = momentos.split(':')
  const [a, b] = trecho ? trecho.split('-').map(Number) : [0, total - 1]
  fotos = Array.from({ length: b - a + 1 }, (_, i) => [(a + i) / (total - 1), String(a + i).padStart(3, '0')])
    .filter(([, nome]) => !existsSync(join(pasta, `${nome}.webp`))) // retoma de onde parou
} else fotos = momentos.split(',').map((p) => [Number(p), `p${p}${chama === '0' ? '' : '-b'}`])

const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const perfil = mkdtempSync(join(tmpdir(), 'subsolo-'))
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--remote-debugging-port=0', '--no-first-run', '--ignore-gpu-blocklist', '--use-angle=gl',
  `--user-data-dir=${perfil}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
const porta = await new Promise((r) => {
  let s = ''
  chrome.stderr.on('data', (d) => { s += d; const m = s.match(/127\.0\.0\.1:(\d+)/); if (m) r(m[1]) })
})
let alvo
while (!alvo) { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find((t) => t.type === 'page'); if (!alvo) await espera(100) }
const ws = new WebSocket(alvo.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pend = new Map()
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { pend.get(m.id)(m); pend.delete(m.id) } }
ws.onclose = () => process.exit(pend.size ? 1 : 0)
const cdp = (method, params = {}) => new Promise((r) => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
const js = async (expression) => {
  const m = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (m.result?.exceptionDetails) { console.error(m.result.exceptionDetails.exception?.description ?? m.result.exceptionDetails.text); chrome.kill(); process.exit(1) }
  return m.result.result.value
}
const quadro = (await cdp('Page.getFrameTree')).result.frameTree.frame.id
await cdp('Page.setDocumentContent', { frameId: quadro, html: readFileSync(join(import.meta.dirname, 'cena.html'), 'utf8') })
while (!(await js('!!window.pronto'))) await espera(50)
await js(`window.fonteDaCena = ${JSON.stringify(readFileSync(join(import.meta.dirname, 'cena.glsl'), 'utf8'))}; 1`)
let t = Date.now()
console.log('placa:', await js(`prepara(${larg}, ${alt})`), `| preparo ${Date.now() - t} ms`)
for (const [p, nome] of fotos) {
  t = Date.now()
  const b = Buffer.from(await js(`fotografa(${p}, ${amostras}, ${chama})`), 'base64')
  writeFileSync(join(pasta, `${nome}.webp`), b)
  console.log(nome, `${Math.round(b.length / 1024)} KB`, `${Date.now() - t} ms`)
}
await cdp('Browser.close')
process.exit(0)
