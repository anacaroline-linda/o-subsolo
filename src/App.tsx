import { MotionConfig } from 'framer-motion'
import { Leiaute } from './componentes/estrutura/Leiaute'
import { Inicio } from './paginas/Inicio'

export function App() {
  return (
    // "user" respeita a opção do sistema de reduzir animações.
    <MotionConfig reducedMotion="user">
      <Leiaute>
        <Inicio />
      </Leiaute>
    </MotionConfig>
  )
}
