// Escolhe a passagem a partir da leitura feita de cada trecho (estados, pesos e
// intensidade) e do mapa de ligações. Nenhuma palavra do texto é consultada.
import { ligacoes, type EstadoId } from './estados.ts'
import type { Intensidade, Passagem } from './tipos.ts'

export type Escolha = {
  passagem: Passagem
  /** Quando a passagem chega por um estado vizinho, explica o caminho. */
  caminho?: string
}

const PESO_DIRETO = { 1: 2.5, 2: 6, 3: 10 }
const PROXIMIDADE = [1, 0.7, 0.35] // mesma intensidade, um passo, dois passos

/** Quanto a passagem conversa com o estado, e qual vizinho mais contribui. */
export function afinidade(p: Passagem, estado: EstadoId, intensidade: Intensidade) {
  const peso = p.estados[estado]
  const direta = peso ? PESO_DIRETO[peso] : 0

  let vizinha = 0
  let caminho: string | undefined
  for (const l of ligacoes) {
    if (!l.entre.includes(estado)) continue
    const outro = l.entre[0] === estado ? l.entre[1] : l.entre[0]
    const valor = 6.5 * ((p.estados[outro] ?? 0) / 3) * (l.forca / 3)
    if (valor > vizinha) {
      vizinha = valor
      caminho = l.porque
    }
  }
  // O estado escolhido manda; a vizinhança enriquece ou, sozinha, abre outra porta.
  const base = direta ? direta + vizinha * 0.2 : vizinha
  return {
    nota: base * PROXIMIDADE[Math.abs(p.intensidade - intensidade)],
    caminho: direta ? undefined : caminho,
  }
}

/** `recentes` vai da mais antiga para a mais nova. */
export function escolherPassagem(
  acervo: Passagem[],
  estado: EstadoId,
  intensidade: Intensidade,
  recentes: string[] = [],
  sortear: () => number = Math.random,
): Escolha {
  const ultima = recentes.at(-1)
  const candidatas = acervo
    .filter((p) => p.id !== ultima)
    .map((passagem) => {
      const a = afinidade(passagem, estado, intensidade)
      // Já lida há pouco: só volta quando as outras boas se esgotam.
      const nota = recentes.includes(passagem.id) ? a.nota * 0.15 : a.nota
      return { passagem, caminho: a.caminho, nota }
    })
    .sort((a, b) => b.nota - a.nota)

  const corte = candidatas[0].nota * 0.5
  // O número de concorrentes acompanha o tamanho do acervo, para nenhuma passagem ficar esquecida.
  const limite = Math.max(8, Math.ceil(acervo.length / 5))
  const melhores = candidatas.filter((c) => c.nota >= corte).slice(0, limite)

  // Sorteio em que as mais próximas têm mais chance.
  let ponto = sortear() * melhores.reduce((s, c) => s + c.nota ** 2, 0)
  const { passagem, caminho } = melhores.find((c) => (ponto -= c.nota ** 2) < 0) ?? melhores[0]
  return { passagem, caminho }
}
