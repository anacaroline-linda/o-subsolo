import { type MotionValue, useMotionValueEvent } from 'framer-motion'
import { useCallback, useEffect, useRef } from 'react'

const TOTAL = 289
const endereco = (i: number) => `${import.meta.env.BASE_URL}cena/${String(i).padStart(3, '0')}.webp`

// Primeiro quadros espaçados, depois os intermediários: a descida já funciona
// inteira antes de tudo terminar de carregar.
const ordem = [...new Set([24, 12, 6, 3, 1].flatMap((passo) =>
  Array.from({ length: Math.ceil(TOTAL / passo) }, (_, i) => i * passo)))]

/** Mostra o quadro da filmagem que corresponde ao ponto da descida (0 a 1). */
export function Filme({ progresso }: { progresso: MotionValue<number> }) {
  const tela = useRef<HTMLCanvasElement>(null)
  const quadros = useRef<(HTMLImageElement | undefined)[]>([])

  const desenhar = useCallback((p: number, misturar = false) => {
    const canvas = tela.current
    const ctx = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !ctx) return

    const maisProximo = (i: number) => {
      for (let d = 0; d < TOTAL; d++) {
        const q = quadros.current[i - d] ?? quadros.current[i + d]
        if (q) return q
      }
    }
    const pintar = (q: HTMLImageElement | undefined, opacidade: number) => {
      if (!q) return
      const escala = Math.max(canvas.width / q.width, canvas.height / q.height)
      const l = q.width * escala
      const a = q.height * escala
      ctx.globalAlpha = opacidade
      ctx.drawImage(q, (canvas.width - l) / 2, (canvas.height - a) / 2, l, a)
    }

    const posicao = Math.min(Math.max(p, 0), 1) * (TOTAL - 1)
    if (!misturar) {
      pintar(maisProximo(Math.round(posicao)), 1)
      return
    }
    const i = Math.floor(posicao)
    pintar(maisProximo(i), 1)
    if (posicao > i && quadros.current[i + 1]) pintar(quadros.current[i + 1], posicao - i)
  }, [])

  // Em movimento, mistura quadros vizinhos; devagar ou em repouso, mostra um único quadro nítido.
  const repouso = useRef(0)
  useMotionValueEvent(progresso, 'change', (p) => {
    desenhar(p, Math.abs(progresso.getVelocity()) > 0.015)
    window.clearTimeout(repouso.current)
    repouso.current = window.setTimeout(() => desenhar(p), 90)
  })

  useEffect(() => {
    const canvas = tela.current!
    let ativo = true

    const ajustar = () => {
      const densidade = Math.min(window.devicePixelRatio, 1.5)
      canvas.width = Math.round(canvas.clientWidth * densidade)
      canvas.height = Math.round(canvas.clientHeight * densidade)
      desenhar(progresso.get())
    }
    const observador = new ResizeObserver(ajustar)
    observador.observe(canvas)

    const fila = [...ordem]
    const carregar = async () => {
      while (ativo && fila.length) {
        const i = fila.shift()!
        if (quadros.current[i]) continue
        const img = new Image()
        img.src = endereco(i)
        try {
          await img.decode()
        } catch {
          continue // quadro indisponível: o mais próximo ocupa o lugar
        }
        if (!ativo) return
        quadros.current[i] = img
        desenhar(progresso.get())
      }
    }
    for (let n = 0; n < 6; n++) void carregar()

    return () => {
      ativo = false
      window.clearTimeout(repouso.current)
      observador.disconnect()
    }
  }, [desenhar, progresso])

  return <canvas ref={tela} aria-hidden="true" className="absolute inset-0 size-full" />
}
