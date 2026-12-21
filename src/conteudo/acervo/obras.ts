/**
 * Origem de cada obra do acervo.
 *
 * Direitos: Dostoiévski morreu em 1881, e os textos em russo estão em domínio público.
 * Os arquivos foram copiados do Wikisource em russo, que distribui suas páginas sob CC BY-SA.
 * As traduções foram feitas para este projeto, direto do russo. Nenhuma tradução publicada foi usada.
 */
export type Obra = {
  /** Título em russo. */
  original: string
  /** Primeira publicação. */
  ano: string
  /** Edição que a página do Wikisource declara ter seguido. */
  edicao: string
}

const quinzeVolumes = 'Obras em 15 volumes, editora Naúka'
const azLib = 'Biblioteca az.lib.ru, sem edição em papel informada'
const semEdicao = 'A página não informa a edição'

/** Na ordem em que as obras foram publicadas. */
export const obras: Record<string, Obra> = {
  'Gente Pobre': { original: 'Бедные люди', ano: '1846', edicao: quinzeVolumes },
  'O Duplo': { original: 'Двойник', ano: '1846, revista em 1866', edicao: quinzeVolumes },
  'A Senhoria': { original: 'Хозяйка', ano: '1847', edicao: quinzeVolumes },
  'Um Coração Fraco': { original: 'Слабое сердце', ano: '1848', edicao: azLib },
  'Noites Brancas': { original: 'Белые ночи', ano: '1848', edicao: 'Obras em 15 volumes, 1988' },
  'Niétotchka Niezvánova': { original: 'Неточка Незванова', ano: '1849', edicao: 'Obras em 15 volumes, 1988' },
  'O Pequeno Herói': { original: 'Маленький герой', ano: '1857', edicao: 'Biblioteca ilibrary.ru, sem edição em papel informada' },
  'Recordações da Casa dos Mortos': { original: 'Записки из Мёртвого дома', ano: '1860–1862', edicao: 'Obras em 10 volumes, 1957, segundo o texto de 1875' },
  'Humilhados e Ofendidos': { original: 'Униженные и оскорблённые', ano: '1861', edicao: quinzeVolumes },
  'Uma História Lamentável': { original: 'Скверный анекдот', ano: '1862', edicao: quinzeVolumes },
  'Notas de Inverno sobre Impressões de Verão': { original: 'Зимние заметки о летних впечатлениях', ano: '1863', edicao: 'Obras completas em 30 volumes, 1972–1990' },
  'Memórias do Subsolo': { original: 'Записки из подполья', ano: '1864', edicao: semEdicao },
  'Crime e Castigo': { original: 'Преступление и наказание', ano: '1866', edicao: 'Biblioteca lib.ru, sem edição em papel informada' },
  'O Jogador': { original: 'Игрок', ano: '1866', edicao: 'Conferido pelo Wikisource com as Obras em 10 volumes, 1957' },
  'O Idiota': { original: 'Идиот', ano: '1868–1869', edicao: 'Obras completas em 30 volumes, 1972–1990' },
  'O Eterno Marido': { original: 'Вечный муж', ano: '1870', edicao: azLib },
  'Os Demônios': { original: 'Бесы', ano: '1871–1872', edicao: quinzeVolumes },
  'Bobók': { original: 'Бобок', ano: '1873', edicao: azLib },
  'O Adolescente': { original: 'Подросток', ano: '1875', edicao: semEdicao },
  'Diário de um Escritor': { original: 'Дневник писателя', ano: '1873–1881', edicao: azLib },
  'Uma Criatura Dócil': { original: 'Кроткая', ano: '1876', edicao: 'Biblioteca ilibrary.ru, sem edição em papel informada' },
  'O Sonho de um Homem Ridículo': { original: 'Сон смешного человека', ano: '1877', edicao: azLib },
  'Os Irmãos Karamázov': { original: 'Братья Карамазовы', ano: '1879–1880', edicao: quinzeVolumes },
}
