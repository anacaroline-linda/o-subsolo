import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { textos } from '../../conteudo/textos'
import { Botao } from '../interface/Botao'
import { Leitura } from '../leitura/Leitura'
import { Filme } from './Filme'
import { Grao } from './Grao'
import { Neve } from './Neve'

type Lugar = 'rua' | 'escada' | 'subsolo'

const SEGUNDOS_DESCENDO = 7.5
const SEGUNDOS_SUBINDO = 8

/** Da rua ao subsolo: a rolagem da página conduz a câmera. */
export function Descida() {
  const semMovimento = useReducedMotion()
  const secao = useRef<HTMLElement>(null)
  const chegada = useRef<HTMLParagraphElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const [lugar, setLugar] = useState<Lugar>('rua')
  const [lendo, setLendo] = useState(false)

  // Ponto da descida: 0 na rua, 1 no subsolo.
  const { scrollYProgress } = useScroll({ target: secao, offset: ['start start', 'end end'] })
  const suave = useSpring(scrollYProgress, { stiffness: 70, damping: 22, restDelta: 0.0002 })
  const progresso = useMotionValue(0)
  const acompanhar = (s: number) => {
    // As pontas da rolagem ficam paradas, para a imagem respirar.
    if (!semMovimento) progresso.set(Math.min(Math.max((s - 0.015) / 0.95, 0), 1))
  }
  useMotionValueEvent(suave, 'change', acompanhar)
  useMotionValueEvent(progresso, 'change', (p) => {
    setLugar(p < 0.08 ? 'rua' : p > 0.95 ? 'subsolo' : 'escada')
  })

  const opacidadeTitulo = useTransform(progresso, [0.01, 0.13], [1, 0])
  const alturaTitulo = useTransform(progresso, [0, 0.13], ['0vh', '-5vh'])
  const opacidadeChegada = useTransform(progresso, [0.95, 1], [0, 1])
  const fotoRua = useTransform(progresso, [0, 0.008], [1, 0])
  const fotoSubsolo = useTransform(progresso, [0.992, 1], [0, 1])

  // Velas: alterna suavemente entre duas fotografias com chamas diferentes.
  const oscilacao = useMotionValue(0)
  useEffect(() => {
    if (lugar !== 'subsolo' || semMovimento) return
    let pedido = 0
    const passo = (t: number) => {
      const s = t / 1000
      const onda = Math.sin(s * 2.1) + Math.sin(s * 3.7 + 1.3) + 0.6 * Math.sin(s * 7.9 + 0.4)
      oscilacao.set(0.5 + onda * 0.18)
      pedido = requestAnimationFrame(passo)
    }
    pedido = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(pedido)
  }, [lugar, semMovimento, oscilacao])

  // Percurso automático dos botões. Qualquer gesto da pessoa interrompe.
  const interromper = useRef<() => void>(undefined)
  useEffect(() => () => interromper.current?.(), [])

  function ir(destino: 'rua' | 'subsolo') {
    interromper.current?.()
    const focar = () =>
      requestAnimationFrame(() =>
        (destino === 'subsolo' ? chegada : titulo).current?.focus({ preventScroll: true }))

    if (semMovimento) {
      progresso.set(destino === 'subsolo' ? 1 : 0)
      focar()
      return
    }
    const fim = destino === 'subsolo' ? secao.current!.offsetHeight - window.innerHeight : 0
    const percurso = animate(window.scrollY, fim, {
      duration: destino === 'subsolo' ? SEGUNDOS_DESCENDO : SEGUNDOS_SUBINDO,
      ease: [0.4, 0.05, 0.4, 1],
      onUpdate: (y) => window.scrollTo(0, y),
      onComplete: () => {
        limpar()
        focar()
      },
    })
    const gestos = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    const parar = () => {
      percurso.stop()
      limpar()
    }
    const limpar = () => {
      gestos.forEach((g) => window.removeEventListener(g, parar))
      interromper.current = undefined
    }
    gestos.forEach((g) => window.addEventListener(g, parar, { passive: true }))
    interromper.current = parar
  }

  return (
    <section ref={secao} className={semMovimento ? 'h-svh' : 'h-[620svh]'}>
      <div className="sticky top-0 h-svh overflow-hidden bg-carvao">
        <Filme progresso={progresso} />
        <motion.img
          src={`${import.meta.env.BASE_URL}cena/rua.webp`}
          alt={textos.descida.descricaoRua}
          aria-hidden={lugar === 'subsolo'}
          style={{ opacity: fotoRua }}
          className="absolute inset-0 size-full object-cover"
        />
        <motion.div
          aria-hidden={lugar !== 'subsolo'}
          style={{ opacity: fotoSubsolo }}
          className="absolute inset-0"
        >
          <img
            src={`${import.meta.env.BASE_URL}cena/subsolo.webp`}
            alt={textos.descida.descricaoSubsolo}
            className="absolute inset-0 size-full object-cover"
          />
          <motion.img
            src={`${import.meta.env.BASE_URL}cena/subsolo-chama.webp`}
            alt=""
            style={{ opacity: oscilacao }}
            className="absolute inset-0 size-full object-cover"
          />
        </motion.div>
        {!semMovimento && <Neve progresso={progresso} />}
        <Grao />

        {/* A rua */}
        <motion.div
          inert={lugar !== 'rua'}
          style={{ opacity: opacidadeTitulo, y: alturaTitulo }}
          className="absolute inset-x-0 bottom-0 flex flex-col items-center"
        >
          <motion.h1
            ref={titulo}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.6, delay: 1.4, ease: 'easeOut' }}
            className="font-titulo text-[clamp(4.25rem,min(11.5vw,20svh),12rem)] leading-[0.9] font-light tracking-[-0.025em] whitespace-nowrap outline-none"
          >
            {textos.nomeDoSite}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 3, ease: 'easeOut' }}
            className="mt-[1.5svh]"
          >
            <Botao onClick={() => ir('subsolo')} className="group flex-col gap-3! px-6">
              {textos.descida.descer}
              <span
                aria-hidden="true"
                className="h-[5svh] w-px origin-top scale-y-60 bg-ouro/70 transition-transform duration-1000 ease-out group-hover:scale-y-100"
              />
            </Botao>
          </motion.div>
        </motion.div>

        {/* O subsolo */}
        <motion.div
          inert={lugar !== 'subsolo'}
          style={{ opacity: opacidadeChegada }}
          className="absolute inset-x-0 bottom-[5svh]"
        >
          {/* Durante a leitura, a pergunta sai da mesa para não aparecer por trás. */}
          <div
            className={`flex flex-col items-center gap-2 px-6 text-center transition-opacity duration-700 ${lendo ? 'opacity-0' : ''}`}
          >
            <p
              ref={chegada}
              tabIndex={-1}
              className="font-titulo text-[clamp(1.75rem,3vw,2.75rem)] leading-tight text-balance outline-none"
            >
              {textos.descida.pergunta}
            </p>
            <div className="flex flex-wrap justify-center gap-x-6">
              <Botao destaque onClick={() => setLendo(true)}>
                {textos.descida.responder}
              </Botao>
              <Botao onClick={() => ir('rua')}>{textos.descida.voltar}</Botao>
            </div>
          </div>
        </motion.div>

        {/* A imagem surge do preto, como no começo de um filme. */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 3, delay: 0.3, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 -z-0 bg-carvao"
        />
      </div>
      <Leitura aberta={lendo} aoFechar={() => setLendo(false)} />
    </section>
  )
}
