import { type EstadoId, estados } from '../../conteudo/acervo/estados.ts'
import type { Intensidade } from '../../conteudo/acervo/tipos.ts'
import { textos } from '../../conteudo/textos'
import { Botao } from '../interface/Botao'
import { TituloDaEtapa } from './TituloDaEtapa'

type Props = {
  estado: EstadoId
  aoEscolher: (f: Intensidade) => void
  aoVoltar: () => void
}

// O tamanho da letra cresce com a força do sentimento.
const tamanhos = [
  'text-[1.6rem] text-marfim/75',
  'text-[clamp(2.1rem,4vw,2.9rem)] text-marfim/90',
  'text-[clamp(2.75rem,6.5vw,4.75rem)]',
]

export function EtapaForca({ estado, aoEscolher, aoVoltar }: Props) {
  return (
    <div className="m-auto w-full max-w-4xl">
      <TituloDaEtapa className="text-[clamp(1.9rem,4vw,3.25rem)] leading-tight font-light text-ambar">
        {estados[estado].nome}
      </TituloDaEtapa>
      <p className="mt-3 max-w-xl leading-relaxed text-marfim/80">{estados[estado].definicao}</p>

      <p id="com-que-forca" className="mt-[7svh] text-marfim/80">
        {textos.leitura.comQueForca}
      </p>
      <ul aria-labelledby="com-que-forca" className="mt-3 flex flex-col items-start gap-2 md:flex-row md:items-baseline md:gap-14">
        {textos.leitura.forcas.map((nome, i) => (
          <li key={nome}>
            <button
              type="button"
              onClick={() => aoEscolher((i + 1) as Intensidade)}
              className={`min-h-12 cursor-pointer font-titulo leading-tight font-light transition-colors duration-500 hover:text-ambar focus-visible:text-ambar ${tamanhos[i]}`}
            >
              {nome}
            </button>
          </li>
        ))}
      </ul>

      <Botao onClick={aoVoltar} className="mt-[7svh] -ml-3">
        {textos.leitura.outroSentimento}
      </Botao>
    </div>
  )
}
