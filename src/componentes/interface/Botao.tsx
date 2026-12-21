import type { ComponentProps } from 'react'

export function Botao({ className = '', ...propriedades }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border border-neutral-400 px-4 hover:bg-neutral-100 ${className}`}
      {...propriedades}
    />
  )
}
