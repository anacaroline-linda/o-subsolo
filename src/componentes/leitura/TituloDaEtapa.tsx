import { type ReactNode, useEffect, useRef } from 'react'

/** Título que recebe o foco ao surgir, para que leitores de tela anunciem a nova etapa. */
export function TituloDaEtapa({ children, className = '' }: { children: ReactNode; className?: string }) {
  const titulo = useRef<HTMLHeadingElement>(null)
  useEffect(() => titulo.current?.focus({ preventScroll: true }), [])

  return (
    <h2 ref={titulo} tabIndex={-1} className={`font-titulo text-balance outline-none ${className}`}>
      {children}
    </h2>
  )
}
