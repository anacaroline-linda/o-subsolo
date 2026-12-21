import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & {
  /** Em âmbar, para a ação principal. */
  destaque?: boolean
}

export function Botao({ destaque, className = '', ...propriedades }: Props) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 cursor-pointer items-center gap-3 px-3 text-[0.95rem] transition-colors duration-500 hover:text-marfim ${destaque ? 'text-ambar' : 'text-marfim/85'} ${className}`}
      {...propriedades}
    />
  )
}
