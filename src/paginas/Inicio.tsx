import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Botao } from '../componentes/interface/Botao'
import { textos } from '../conteudo/textos'

// Página provisória: será substituída na etapa de design.
export function Inicio() {
  const [repeticao, setRepeticao] = useState(0)

  return (
    <section className="m-auto flex flex-col items-center gap-6 text-center">
      {/* Mudar a "key" recria o bloco e reinicia a animação. */}
      <motion.div
        key={repeticao}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl sm:text-5xl">{textos.nomeDoSite}</h1>
        <p className="mt-3">{textos.inicio.situacao}</p>
      </motion.div>
      <Botao onClick={() => setRepeticao((n) => n + 1)}>
        <RotateCcw size={18} aria-hidden="true" />
        {textos.inicio.repetirAnimacao}
      </Botao>
    </section>
  )
}
