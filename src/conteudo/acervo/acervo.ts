import { crimeECastigo } from './passagens/crime-e-castigo.ts'
import { memoriasDoSubsolo } from './passagens/memorias-do-subsolo.ts'
import { narrativasBreves } from './passagens/narrativas-breves.ts'
import { noitesBrancas } from './passagens/noites-brancas.ts'
import { osIrmaosKaramazov } from './passagens/os-irmaos-karamazov.ts'

/** Tudo o que o visitante pode encontrar: só passagens aprovadas. */
export const acervo = [
  ...memoriasDoSubsolo,
  ...noitesBrancas,
  ...crimeECastigo,
  ...osIrmaosKaramazov,
  ...narrativasBreves,
].filter((p) => p.situacao === 'aprovada')
