import { textos } from '../../conteudo/textos'

export function Cabecalho() {
  return (
    <header className="border-b border-neutral-200 px-5 py-4 sm:px-8 lg:px-12">
      <a href="/">{textos.nomeDoSite}</a>
    </header>
  )
}
