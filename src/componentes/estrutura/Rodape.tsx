import { textos } from '../../conteudo/textos'

export function Rodape() {
  return (
    <footer className="border-t border-neutral-200 px-5 py-4 text-sm text-neutral-600 sm:px-8 lg:px-12">
      {textos.rodape}
    </footer>
  )
}
