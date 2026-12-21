import type { Passagem } from '../tipos'

const comum = {
  traducao: 'Tradução própria, do russo',
  situacao: 'aprovada',
} as const

export const narrativasBreves: Passagem[] = [
  {
    ...comum,
    id: 'criatura-01',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, narrador',
    texto:
      'Sou mestre em falar calado. Passei a vida inteira falando calado e vivi comigo mesmo, em silêncio, tragédias inteiras. Ah, eu também fui infeliz! Fui rejeitado por todos, rejeitado e esquecido. E ninguém, ninguém sabe disso!',
    original:
      'А я мастер молча говорить, я всю жизнь мою проговорил молча и прожил сам с собою целые трагедии молча. О, ведь и я же был несчастлив! Я был выброшен всеми, выброшен и забыт, и никто-то, никто-то этого не знает!',
    parte: 'Primeiro capítulo',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/1-03.txt',
    estados: { orgulho: 3, ressentimento: 3, solidao: 2 },
    intensidade: 2,
    justificativa:
      'O silêncio orgulhoso de quem espera que adivinhem a sua dor e se ressente porque ninguém a percebeu.',
  },
  {
    ...comum,
    id: 'criatura-02',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, narrador',
    texto:
      'As pessoas estão sozinhas na terra: essa é a desgraça! “Há alguém vivo neste campo?”, grita o herói das lendas russas. Eu, que não sou herói, também grito, e ninguém responde.',
    original:
      'Люди на земле одни — вот беда! «Есть ли в поле жив человек?» — кричит русский богатырь. Кричу и я, не богатырь, и никто не откликается.',
    parte: 'Segundo capítulo',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/2-04.txt',
    estados: { solidao: 3, desesperanca: 3, culpa: 1 },
    intensidade: 3,
    justificativa:
      'É dito depois de uma perda sem volta. A solidão deixa de ser um sentimento e parece a própria condição do mundo.',
  },
  {
    ...comum,
    id: 'sonho-01',
    obra: 'O Sonho de um Homem Ridículo',
    voz: 'O homem ridículo, narrador',
    texto:
      'De repente, senti que para mim tanto fazia se o mundo existisse ou se não houvesse nada em lugar nenhum. Comecei a perceber e a sentir, com todo o meu ser, que não havia nada ao meu redor. No começo, ainda me parecia que antes, pelo menos, tinha havido muita coisa. Depois compreendi que antes também não houve nada: era só uma impressão, não sei por quê. Pouco a pouco, me convenci de que também nunca haverá nada.',
    original:
      'Я вдруг почувствовал, что мне все равно было бы, существовал ли бы мир или если б нигде ничего не было. Я стал слышать и чувствовать всем существом моим, что ничего при мне не было. Сначала мне все казалось, что зато было многое прежде, но потом я догадался, что и прежде ничего тоже не было, а только почему-то казалось. Мало-помалу я убедился, что и никогда ничего не будет.',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'o-sonho-de-um-homem-ridiculo/texto.txt',
    estados: { desesperanca: 3, inquietacao: 2, angustia: 2 },
    intensidade: 2,
    justificativa:
      'Descreve a indiferença que apaga o presente, o passado e o futuro. No mesmo conto, é desse vazio que o narrador voltará transformado.',
  },
  {
    ...comum,
    id: 'sonho-02',
    obra: 'O Sonho de um Homem Ridículo',
    voz: 'O homem ridículo, narrador',
    texto:
      'Porque eu vi a verdade. Eu vi e sei que as pessoas podem ser belas e felizes sem perder a capacidade de viver na terra. Não quero e não posso acreditar que o mal seja o estado normal das pessoas.',
    original:
      'Потому что я видел истину, я видел и знаю, что люди могут быть прекрасны и счастливы, не потеряв способности жить на земле. Я не хочу и не могу верить, чтобы зло было нормальным состоянием людей.',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-sonho-de-um-homem-ridiculo/texto.txt',
    estados: { fe: 3, amor: 1, desesperanca: 1 },
    intensidade: 2,
    justificativa:
      'A fé de quem já esteve no fundo e voltou. Não é ingenuidade: é uma recusa, consciente, de aceitar o mal como natural.',
  },
]
