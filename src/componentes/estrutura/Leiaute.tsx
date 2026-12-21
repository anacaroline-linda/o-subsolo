import type { ReactNode } from 'react'

// O cabeçalho e o rodapé ficam de fora nesta amostra, para não quebrar a cena.
// Eles voltam quando o site tiver outras páginas.
export function Leiaute({ children }: { children: ReactNode }) {
  return <main id="conteudo">{children}</main>
}
