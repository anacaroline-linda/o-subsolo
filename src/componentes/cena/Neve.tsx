import { type MotionValue, motion, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

const FLOCOS = 110

/** Neve esparsa, que cai enquanto estamos na rua. */
export function Neve({ progresso }: { progresso: MotionValue<number> }) {
  const tela = useRef<HTMLCanvasElement>(null)
  const opacidade = useTransform(progresso, [0.22, 0.4], [1, 0])

  useEffect(() => {
    const canvas = tela.current!
    const ctx = canvas.getContext('2d')!
    const flocos = Array.from({ length: FLOCOS }, () => ({
      x: Math.random(),
      y: Math.random(),
      perto: Math.random() ** 3,
      fase: Math.random() * 6.28,
    }))
    let pedido = 0
    let antes = performance.now()

    const passo = (agora: number) => {
      pedido = requestAnimationFrame(passo)
      const dt = Math.min(agora - antes, 60) / 1000
      antes = agora
      if (opacidade.get() <= 0) return

      const l = canvas.clientWidth
      const a = canvas.clientHeight
      if (canvas.width !== l || canvas.height !== a) {
        canvas.width = l
        canvas.height = a
      }
      ctx.clearRect(0, 0, l, a)
      ctx.fillStyle = '#ccd5e2'
      for (const f of flocos) {
        f.y += dt * (0.035 + 0.1 * f.perto)
        f.x += dt * (0.008 + 0.012 * Math.sin(agora / 1900 + f.fase)) * (0.5 + f.perto)
        if (f.y > 1.03) {
          f.y = -0.03
          f.x = Math.random()
        }
        if (f.x > 1.03) f.x = -0.03
        ctx.globalAlpha = 0.5 - 0.32 * f.perto
        ctx.beginPath()
        ctx.arc(f.x * l, f.y * a, 0.7 + 2.6 * f.perto, 0, 6.283)
        ctx.fill()
      }
    }
    pedido = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(pedido)
  }, [opacidade])

  return (
    <motion.canvas
      ref={tela}
      aria-hidden="true"
      style={{ opacity: opacidade }}
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}
