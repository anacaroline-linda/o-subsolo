import { useState } from 'react'
import { type EstadoId, estados } from '../../conteudo/acervo/estados.ts'
import { textos } from '../../conteudo/textos'
import { TituloDaEtapa } from './TituloDaEtapa'

const lista = Object.keys(estados) as EstadoId[]

export function EtapaSentimento({ aoEscolher }: { aoEscolher: (e: EstadoId) => void }) {
  const [olhado, setOlhado] = useState<EstadoId>()

  return (
    <div className="m-auto w-full max-w-4xl">
      <TituloDaEtapa className="text-[clamp(1.9rem,4vw,3.25rem)] leading-tight font-light">
        {textos.descida.pergunta}
      </TituloDaEtapa>
      <ul className="mt-[5svh] grid grid-cols-2 gap-x-6 sm:grid-cols-3 sm:gap-x-10" onMouseLeave={() => setOlhado(undefined)}>
        {lista.map((id) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => aoEscolher(id)}
              onMouseEnter={() => setOlhado(id)}
              onFocus={() => setOlhado(id)}
              className={`min-h-12 w-full cursor-pointer py-2 text-left font-titulo text-[clamp(1.3rem,2.5vw,2rem)] leading-tight transition-colors duration-500 hover:text-ambar focus-visible:text-ambar ${olhado && olhado !== id ? 'text-marfim/45' : 'text-marfim'}`}
            >
              {estados[id].nome}
            </button>
          </li>
        ))}
      </ul>
      {/* Em telas de toque, a definição aparece na etapa seguinte. */}
      <p aria-hidden="true" className="mt-[4svh] hidden min-h-14 max-w-xl leading-relaxed text-marfim/75 sm:block">
        {olhado && estados[olhado].definicao}
      </p>
    </div>
  )
}
