import type { EstadoId } from './estados'

/** 3 = central, 2 = presente, 1 = ao fundo */
export type Peso = 1 | 2 | 3

/** 1 = contida, 2 = viva, 3 = extrema */
export type Intensidade = 1 | 2 | 3

export type Passagem = {
  id: string
  /** Texto em português que aparece no site. */
  texto: string
  /** O mesmo trecho em russo, palavra por palavra, como está na fonte. */
  original: string
  obra: string
  parte?: string
  /** Ausente nas obras sem divisão em capítulos. */
  capitulo?: string
  /** Personagem ou narrador. */
  voz: string
  tipo: 'fragmento' | 'monologo-ou-dialogo' | 'aforismo'
  traducao: string
  /** Arquivo do texto russo em ferramentas/acervo/fontes, usado na conferência. */
  fonte: string
  estados: Partial<Record<EstadoId, Peso>>
  intensidade: Intensidade
  /** Por que o trecho dialoga com esses estados. */
  justificativa: string
  /** Só passagens aprovadas podem aparecer para o visitante. */
  situacao: 'em-avaliacao' | 'aprovada'
}
