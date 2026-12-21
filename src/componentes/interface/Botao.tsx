import type { ComponentProps } from 'react'

export function Botao({ className = '', ...propriedades }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 cursor-pointer items-center gap-3 px-3 text-[0.95rem] text-marfim/85 transition-colors duration-500 hover:text-marfim ${className}`}
      {...propriedades}
    />
  )
}
