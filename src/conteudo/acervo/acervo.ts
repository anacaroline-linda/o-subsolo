import { crimeECastigo } from './passagens/crime-e-castigo.ts'
import { diarioDeUmEscritor } from './passagens/diario-de-um-escritor.ts'
import { gentePobre } from './passagens/gente-pobre.ts'
import { humilhadosEOfendidos } from './passagens/humilhados-e-ofendidos.ts'
import { memoriasDoSubsolo } from './passagens/memorias-do-subsolo.ts'
import { narrativasBreves } from './passagens/narrativas-breves.ts'
import { noitesBrancas } from './passagens/noites-brancas.ts'
import { novelasEContos } from './passagens/novelas-e-contos.ts'
import { oAdolescente } from './passagens/o-adolescente.ts'
import { oIdiota } from './passagens/o-idiota.ts'
import { osDemonios } from './passagens/os-demonios.ts'
import { osIrmaosKaramazov } from './passagens/os-irmaos-karamazov.ts'
import { recordacoesDaCasaDosMortos } from './passagens/recordacoes-da-casa-dos-mortos.ts'

/** Tudo o que o visitante pode encontrar: só passagens aprovadas. */
export const acervo = [
  ...crimeECastigo,
  ...diarioDeUmEscritor,
  ...gentePobre,
  ...humilhadosEOfendidos,
  ...memoriasDoSubsolo,
  ...narrativasBreves,
  ...noitesBrancas,
  ...novelasEContos,
  ...oAdolescente,
  ...oIdiota,
  ...osDemonios,
  ...osIrmaosKaramazov,
  ...recordacoesDaCasaDosMortos,
].filter((p) => p.situacao === 'aprovada')
