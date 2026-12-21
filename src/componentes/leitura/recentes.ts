// Lembra as últimas passagens lidas, só neste navegador, para não repeti-las.
const CHAVE = 'o-subsolo:recentes'
const LIMITE = 15

export function lerRecentes(): string[] {
  try {
    const lista: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    return Array.isArray(lista) ? lista.filter((x) => typeof x === 'string') : []
  } catch {
    return [] // navegação privada ou dado inválido: segue sem memória
  }
}

export function guardarRecente(id: string) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify([...lerRecentes().filter((x) => x !== id), id].slice(-LIMITE)))
  } catch {
    // sem armazenamento disponível, a leitura continua normalmente
  }
}
