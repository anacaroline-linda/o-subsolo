// Testes da escolha de passagens. Uso: npm.cmd run testar
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { acervo } from '../../src/conteudo/acervo/acervo.ts'
import { estados, ligacoes } from '../../src/conteudo/acervo/estados.ts'
import { escolherPassagem } from '../../src/conteudo/acervo/selecao.ts'

const ids = Object.keys(estados)
const forcas = [1, 2, 3]
const vizinhos = (e) => ligacoes.filter((l) => l.entre.includes(e)).map((l) => l.entre.find((x) => x !== e))
// sorteio reproduzível
const sorteio = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
const combinacoes = ids.flatMap((e) => forcas.map((i) => [e, i]))

test('toda combinação recebe uma passagem ligada ao estado, diretamente ou por um vizinho', () => {
  const r = sorteio(1)
  for (const [e, i] of combinacoes) for (let n = 0; n < 200; n++) {
    const { passagem, caminho } = escolherPassagem(acervo, e, i, [], r)
    const direta = Boolean(passagem.estados[e])
    assert.ok(direta || vizinhos(e).some((v) => passagem.estados[v]), `${e} ${i} ${passagem.id}`)
    assert.equal(Boolean(caminho), !direta, 'o caminho só aparece quando a ligação é indireta')
  }
})

test('o estado escolhido predomina, mas os vizinhos também aparecem', () => {
  const r = sorteio(2)
  let diretas = 0, total = 0
  for (const [e, i] of combinacoes) for (let n = 0; n < 200; n++) { total++; if (escolherPassagem(acervo, e, i, [], r).passagem.estados[e]) diretas++ }
  const parte = diretas / total
  console.log(`   ligação direta em ${(parte * 100).toFixed(0)}% dos sorteios`)
  assert.ok(parte > 0.75 && parte < 0.99)
})

test('a intensidade muda o resultado', () => {
  const r = sorteio(3)
  const media = (i) => { let s = 0, n = 0; for (const e of ids) for (let k = 0; k < 300; k++) { s += escolherPassagem(acervo, e, i, [], r).passagem.intensidade; n++ } return s / n }
  const [a, b, c] = forcas.map(media)
  console.log(`   intensidade média: ${a.toFixed(2)}, ${b.toFixed(2)}, ${c.toFixed(2)}`)
  assert.ok(a < b && b < c)
})

test('cinco pedidos seguidos do mesmo sentimento não repetem passagem', () => {
  const r = sorteio(4)
  for (const [e, i] of combinacoes) for (let n = 0; n < 50; n++) {
    const lidas = []
    for (let k = 0; k < 5; k++) lidas.push(escolherPassagem(acervo, e, i, lidas, r).passagem.id)
    assert.equal(new Set(lidas).size, 5, `${e} ${i}: ${lidas}`)
  }
})

test('todas as passagens podem ser encontradas', () => {
  const r = sorteio(5), vistas = new Set()
  for (const [e, i] of combinacoes) for (let n = 0; n < 400; n++) vistas.add(escolherPassagem(acervo, e, i, [], r).passagem.id)
  assert.deepEqual(acervo.map((p) => p.id).filter((x) => !vistas.has(x)), [])
})

test('continua respondendo depois que tudo já foi lido', () => {
  const todas = acervo.map((p) => p.id)
  for (const [e, i] of combinacoes) assert.notEqual(escolherPassagem(acervo, e, i, todas).passagem.id, todas.at(-1))
})
