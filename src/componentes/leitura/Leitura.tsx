import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { acervo } from '../../conteudo/acervo/acervo.ts'
import type { EstadoId } from '../../conteudo/acervo/estados.ts'
import { type Escolha, escolherPassagem } from '../../conteudo/acervo/selecao.ts'
import type { Intensidade } from '../../conteudo/acervo/tipos.ts'
import { textos } from '../../conteudo/textos'
import { Botao } from '../interface/Botao'
import { EtapaForca } from './EtapaForca'
import { EtapaPassagem } from './EtapaPassagem'
import { EtapaSentimento } from './EtapaSentimento'
import { guardarRecente, lerRecentes } from './recentes'

/** Do sentimento à passagem, sobre a mesa do subsolo. */
export function Leitura({ aberta, aoFechar }: { aberta: boolean; aoFechar: () => void }) {
  const janela = useRef<HTMLDialogElement>(null)
  const [estado, setEstado] = useState<EstadoId>()
  const [forca, setForca] = useState<Intensidade>()
  const [escolha, setEscolha] = useState<Escolha>()
  const [visita, setVisita] = useState(0)

  useEffect(() => {
    if (!aberta) return
    recomecar()
    setVisita((v) => v + 1) // cada abertura começa limpa, sem o fim da leitura anterior
    janela.current!.showModal()
    // A página fica parada na mesa enquanto a pessoa lê.
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [aberta])

  function recomecar() {
    setEstado(undefined)
    setForca(undefined)
    setEscolha(undefined)
  }

  function buscar(e: EstadoId, f: Intensidade) {
    const nova = escolherPassagem(acervo, e, f, lerRecentes())
    guardarRecente(nova.passagem.id)
    setForca(f)
    setEscolha(nova)
  }

  let etapa: ReactNode
  let chave: string
  if (!estado) {
    chave = 'sentimento'
    etapa = <EtapaSentimento aoEscolher={setEstado} />
  } else if (!forca || !escolha) {
    chave = 'forca'
    etapa = <EtapaForca estado={estado} aoEscolher={(f) => buscar(estado, f)} aoVoltar={recomecar} />
  } else {
    chave = escolha.passagem.id
    etapa = (
      <EtapaPassagem escolha={escolha} aoPedirOutra={() => buscar(estado, forca)} aoRecomecar={recomecar} />
    )
  }

  return (
    <dialog
      ref={janela}
      aria-label={textos.descida.pergunta}
      onCancel={(e) => {
        e.preventDefault()
        aoFechar()
      }}
      className="m-0 size-full max-h-none max-w-none bg-transparent text-marfim backdrop:bg-transparent"
    >
      <motion.div
        initial={false}
        animate={{ opacity: aberta ? 1 : 0 }}
        transition={{ duration: aberta ? 1.2 : 0.6, ease: 'easeInOut' }}
        onAnimationComplete={() => {
          if (!aberta) janela.current?.close()
        }}
        className="flex size-full flex-col bg-carvao/85"
      >
        {/* Faixa própria: o texto rola por baixo dela sem encostar no botão. */}
        <div className="flex shrink-0 justify-end p-3 sm:px-6 sm:pt-5">
          <Botao onClick={aoFechar}>
            {textos.leitura.fechar}
            <X size={18} strokeWidth={1.25} aria-hidden="true" />
          </Botao>
        </div>
        <AnimatePresence key={visita} mode="wait">
          <motion.div
            key={chave}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="flex min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-4 pb-14 sm:px-10"
          >
            {etapa}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </dialog>
  )
}
