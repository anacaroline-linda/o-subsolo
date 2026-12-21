import type { ReactNode } from 'react'
import { textos } from '../../conteudo/textos'
import { Cabecalho } from './Cabecalho'
import { Rodape } from './Rodape'

export function Leiaute({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:p-2"
      >
        {textos.pularParaConteudo}
      </a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col px-5 py-10 sm:px-8 lg:px-12">
        {children}
      </main>
      <Rodape />
    </div>
  )
}
