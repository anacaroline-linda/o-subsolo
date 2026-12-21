import { useEffect, useRef } from 'react'
import type { Escolha } from '../../conteudo/acervo/selecao.ts'
import { textos } from '../../conteudo/textos'
import { Botao } from '../interface/Botao'

type Props = { escolha: Escolha; aoPedirOutra: () => void; aoRecomecar: () => void }

export function EtapaPassagem({ escolha: { passagem: p, caminho }, aoPedirOutra, aoRecomecar }: Props) {
  const citacao = useRef<HTMLQuoteElement>(null)
  useEffect(() => citacao.current?.focus({ preventScroll: true }), [])

  // "I", "IV"... levam a palavra "capítulo"; "Primeira noite" não.
  const capitulo = p.capitulo && /^[IVX]+$/.test(p.capitulo) ? `${textos.leitura.capitulo} ${p.capitulo}` : p.capitulo
  const curta = p.texto.length < 170

  return (
    <article className="m-auto w-full max-w-[42rem]">
      <blockquote
        ref={citacao}
        tabIndex={-1}
        className={`font-titulo whitespace-pre-line text-pretty outline-none ${
          curta
            ? 'text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.25] font-light'
            : 'text-[clamp(1.35rem,2vw,1.7rem)] leading-[1.5]'
        }`}
      >
        {p.texto}
      </blockquote>
      <footer className="mt-8 text-[0.95rem] leading-relaxed text-marfim/75">
        <p>{p.voz}</p>
        <p>
          <cite className="font-titulo text-[1.2rem] text-marfim">{p.obra}</cite>
          {[p.parte, capitulo].filter(Boolean).map((x) => `, ${x}`)}
        </p>
        <p>{p.traducao}</p>
      </footer>

      {/* A leitura do site fica separada das palavras de Dostoiévski. */}
      <section className="mt-12 border-t border-ouro/30 pt-6 leading-relaxed">
        <h3 className="text-[0.95rem] text-ouro">{textos.leitura.porQue}</h3>
        {caminho && <p className="mt-2 text-marfim/85">{caminho}</p>}
        <p className="mt-2 text-marfim/85">{p.justificativa}</p>
      </section>

      <div className="mt-10 -ml-3 flex flex-wrap gap-x-6">
        <Botao destaque onClick={aoPedirOutra}>
          {textos.leitura.outraPassagem}
        </Botao>
        <Botao onClick={aoRecomecar}>{textos.leitura.recomecar}</Botao>
      </div>
    </article>
  )
}
