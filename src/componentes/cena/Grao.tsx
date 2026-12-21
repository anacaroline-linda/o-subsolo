import { useEffect, useRef } from 'react'

/** Textura fina de película fotográfica sobre a cena. */
export function Grao() {
  const camada = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const lado = 256
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = lado
    const ctx = canvas.getContext('2d')!
    const imagem = ctx.createImageData(lado, lado)
    for (let i = 0; i < imagem.data.length; i += 4) {
      // Média de três sorteios: grão mais próximo do fotográfico.
      const v = ((Math.random() + Math.random() + Math.random()) / 3) * 255
      imagem.data.set([v, v, v, 255], i)
    }
    ctx.putImageData(imagem, 0, 0)
    camada.current!.style.backgroundImage = `url(${canvas.toDataURL()})`
  }, [])

  return <div ref={camada} aria-hidden="true" className="grao" />
}
