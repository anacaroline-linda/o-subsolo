import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const osDemonios: Passagem[] = [
  {
    ...comum,
    id: 'demonios-01',
    obra: 'Os Demônios',
    voz: 'O narrador, sobre Stiepan Trofímovitch e Varvara Petrovna',
    texto:
      'Há amizades estranhas: os dois amigos quase querem devorar um ao outro, vivem assim a vida inteira e, no entanto, não conseguem se separar. Separar-se é mesmo impossível: o amigo que se zangar e romper o laço será o primeiro a adoecer e talvez até morra, se isso acontecer.',
    original:
      'Есть дружбы странные: оба друга один другого почти съесть хотят, всю жизнь так живут, а между тем расстаться не могут. Расстаться даже никак нельзя: раскапризившийся и разорвавший связь друг первый же заболеет и, пожалуй, умрет, если это случится.',
    parte: 'Primeira parte',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'os-demonios/1-01.txt',
    estados: { obsessao: 3, ressentimento: 2, amor: 2 },
    intensidade: 2,
    justificativa:
      'Descreve vínculos em que ferir e depender andam juntos. Quem vive preso a alguém de quem não consegue gostar em paz entenderá essa amizade.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-02',
    obra: 'Os Demônios',
    voz: 'Mária Lebiádkina, a Chátov',
    texto:
      '“Assim é, diz ela, a mãe de Deus é a grande mãe, a terra úmida, e nisso está uma grande alegria para o ser humano. E toda tristeza da terra, toda lágrima da terra é alegria para nós. E quando você tiver encharcado com as suas lágrimas o chão, até dois palmos de profundidade, logo vai se alegrar com tudo. E nenhuma, nenhuma dor você terá mais, diz ela, pois essa é a profecia.” Essas palavras ficaram então gravadas em mim. Desde aquele dia, ao rezar, quando me inclino até o chão, beijo a terra todas as vezes, beijo e choro. E vou lhe dizer, Chátuchka: não há nada de mau nessas lágrimas. Mesmo que você não tenha dor nenhuma, as suas lágrimas vão correr só de alegria. As lágrimas correm sozinhas, isso é certo.',
    original:
      '«Так, говорит, богородица — великая мать сыра земля есть, и великая в том для человека заключается радость. И всякая тоска земная и всякая слеза земная — радость нам есть; а как напоишь слезами своими под собой землю на пол-аршина в глубину, то тотчас же о всем и возрадуешься. И никакой, никакой, говорит, горести твоей больше не будет, таково, говорит, есть пророчество». Запало мне тогда это слово. Стала я с тех пор на молитве, творя земной поклон, каждый раз землю целовать, сама целую и плачу. И вот я тебе скажу, Шатушка: ничего-то нет в этих слезах дурного; и хотя бы и горя у тебя никакого не было, всё равно слезы твои от одной радости побегут. Сами слезы бегут, это верно.',
    parte: 'Primeira parte',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/1-04.txt',
    estados: { fe: 3, angustia: 2, amor: 1 },
    intensidade: 2,
    justificativa:
      'Uma mulher humilhada por todos transforma o choro em oração. A tristeza não é negada: é entregue à terra, que a recebe.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-03',
    obra: 'Os Demônios',
    voz: 'Kiríllov e Stavróguin',
    texto:
      '— O senhor já viu uma folha, uma folha de árvore?\n— Já.\n— Vi uma há pouco tempo, amarela, com um pouco de verde, meio apodrecida nas beiradas. O vento a levava. Quando eu tinha dez anos, no inverno, fechava os olhos de propósito e imaginava uma folha verde, viva, com as suas nervuras, e o sol brilhando. Eu abria os olhos e não acreditava, porque era bom demais, e fechava de novo.\n— O que é isso, uma alegoria?\n— Não… para quê? Não é alegoria, é só uma folha, uma folha. A folha é boa. Tudo é bom.\n— Tudo?\n— Tudo. O homem é infeliz porque não sabe que é feliz. Só por isso. É só isso, só isso! Quem souber ficará feliz na mesma hora, no mesmo instante.',
    original:
      'Видали вы лист, с дерева лист? — Видал. — Я видел недавно желтый, немного зеленого, с краев подгнил. Ветром носило. Когда мне было десять лет, я зимой закрывал глаза нарочно и представлял лист — зеленый, яркий с жилками, и солнце блестит. Я открывал глаза и не верил, потому что очень хорошо, и опять закрывал. — Это что же, аллегория? — Н-нет… зачем? Я не аллегорию, я просто лист, один лист. Лист хорош. Всё хорошо. — Всё? — Всё. Человек несчастлив потому, что не знает, что он счастлив; только потому. Это всё, всё! Кто узнает, тотчас сейчас станет счастлив, сию минуту.',
    parte: 'Segunda parte',
    capitulo: 'I',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/2-01.txt',
    estados: { inquietacao: 3, fe: 2, desesperanca: 2 },
    intensidade: 1,
    justificativa:
      'Kiríllov encontra numa folha comum a prova de que a felicidade já existe e passa despercebida. O diálogo é simples e inquieta, porque quem fala é um homem à beira do abismo.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-04',
    obra: 'Os Demônios',
    voz: 'Kiríllov, a Chátov',
    texto:
      'Há segundos, vêm apenas cinco ou seis de cada vez, em que a gente sente, de repente, a presença da harmonia eterna, plenamente alcançada. Isso não é da terra. Não digo que seja do céu, digo que o homem, na sua forma terrena, não consegue suportar. É preciso mudar fisicamente ou morrer. É um sentimento claro e indiscutível. É como se, de repente, a gente sentisse a natureza inteira e dissesse: sim, isto é verdade. Quando Deus criava o mundo, dizia no fim de cada dia da criação: “Sim, isto é verdade, isto é bom”. Isso… isso não é enternecimento, é apenas alegria. A gente não perdoa nada, porque já não há o que perdoar. Também não é que a gente ame. Ah, é mais alto do que o amor!',
    original:
      'Есть секунды, их всего зараз приходит пять или шесть, и вы вдруг чувствуете присутствие вечной гармонии, совершенно достигнутой. Это не земное; я не про то, что оно небесное, а про то, что человек в земном виде не может перенести. Надо перемениться физически или умереть. Это чувство ясное и неоспоримое. Как будто вдруг ощущаете всю природу и вдруг говорите: да, это правда. Бог, когда мир создавал, то в конце каждого дня создания говорил: «Да, это правда, это хорошо». Это… это не умиление, а только так, радость. Вы не прощаете ничего, потому что прощать уже нечего. Вы не то что любите, о — тут выше любви!',
    parte: 'Terceira parte',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/3-05.txt',
    estados: { fe: 3, inquietacao: 3, amor: 1 },
    intensidade: 3,
    justificativa:
      'Tenta descrever segundos em que tudo parece certo e nada precisa ser perdoado. É a fé vivida como um clarão, tão intenso que assusta.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-05',
    obra: 'Os Demônios',
    voz: 'Stiepan Trofímovitch, a Sófia Matviéievna',
    texto:
      'Meu amigo, menti a vida inteira. Até quando dizia a verdade. Nunca falei pela verdade, só por mim mesmo. Eu já sabia disso antes, mas só agora enxergo… Ah, onde estão os amigos que ofendi com a minha amizade durante a vida inteira? E todos, todos! Sabe, talvez eu esteja mentindo agora também. Com certeza estou mentindo agora também. O principal é que eu mesmo acredito em mim quando minto. O mais difícil na vida é viver e não mentir… e… e não acreditar na própria mentira, sim, sim, é exatamente isso!',
    original:
      'Друг мой, я всю жизнь мою лгал. Даже когда говорил правду. Я никогда не говорил для истины, а только для себя, я это и прежде знал, но теперь только вижу… О, где те друзья, которых я оскорблял моею дружбой всю мою жизнь? И все, и все! Savez-vous, я, может, лгу и теперь; наверно лгу и теперь. Главное в том, что я сам себе верю, когда лгу. Всего труднее в жизни жить и не лгать… и… и собственной лжи не верить, да, да, вот это именно!',
    parte: 'Terceira parte',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/3-07.txt',
    estados: { culpa: 3, vergonha: 3, desilusao: 2 },
    intensidade: 2,
    justificativa:
      'Doente e longe de casa, ele enfim se vê, e desconfia até da própria confissão. Dialoga com a culpa de quem percebe que representou um papel por anos.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-06',
    obra: 'Os Demônios',
    voz: 'Stiepan Trofímovitch, em seus últimos dias',
    texto:
      'A minha imortalidade é necessária já pelo fato de que Deus não vai querer cometer uma injustiça e apagar por completo o fogo do amor por ele que um dia se acendeu em meu coração. E o que é mais precioso do que o amor? O amor é mais alto do que a existência, o amor é a coroa da existência. Como seria possível, então, que a existência não se curvasse diante dele? Se eu o amei e me alegrei com o meu amor, seria possível que ele apagasse a mim e à minha alegria e nos transformasse em nada? Se Deus existe, eu também sou imortal!',
    original:
      'Мое бессмертие уже потому необходимо, что бог не захочет сделать неправды и погасить совсем огонь раз возгоревшейся к нему любви в моем сердце. И что дороже любви? Любовь выше бытия, любовь венец бытия, и как же возможно, чтобы бытие было ей неподклонно? Если я полюбил его и обрадовался любви моей — возможно ли, чтоб он погасил и меня и радость мою и обратил нас в нуль? Если есть бог, то и я бессмертен!',
    parte: 'Terceira parte',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/3-07.txt',
    estados: { fe: 3, amor: 3 },
    intensidade: 2,
    justificativa:
      'A esperança dele não vem de um argumento, vem de ter amado. Fala a quem perdeu alguém e não consegue aceitar que o amor simplesmente termine.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-07',
    obra: 'Os Demônios',
    voz: 'Stiepan Trofímovitch, em seus últimos dias',
    texto:
      'Toda a lei da existência humana está apenas nisto: que o homem possa sempre se curvar diante do que é infinitamente grande. Se tirarem das pessoas o infinitamente grande, elas não vão querer viver e morrerão em desespero. O desmedido e o infinito são tão necessários ao homem quanto este pequeno planeta em que ele mora…',
    original:
      'Весь закон бытия человеческого лишь в том, чтобы человек всегда мог преклониться пред безмерно великим. Если лишить людей безмерно великого, то не станут они жить и умрут в отчаянии. Безмерное и бесконечное так же необходимо человеку, как и та малая планета, на которой он обитает…',
    parte: 'Terceira parte',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/3-07.txt',
    estados: { fe: 3, desesperanca: 2, inquietacao: 2 },
    intensidade: 2,
    justificativa:
      'Para ele, o desespero começa quando nada mais parece maior do que nós. Dialoga com quem sente falta de algo diante do qual se curvar.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'demonios-08',
    obra: 'Os Demônios',
    voz: 'Stavróguin, em carta a Dária Pávlovna',
    texto:
      'Experimentei a minha força em toda parte. A senhora me aconselhou isso, “para conhecer a si mesmo”. Nas provas que fiz para mim e para me exibir, como antes, em toda a minha vida, ela se mostrou sem limites. Diante dos seus olhos, suportei a bofetada do seu irmão. Confessei publicamente o casamento. Mas a que aplicar essa força? Isso eu nunca vi e não vejo nem agora, apesar do encorajamento que a senhora me deu na Suíça e no qual acreditei. Continuo capaz, como sempre fui, de desejar fazer uma boa ação, e sinto prazer nisso. Ao mesmo tempo, desejo também o mal e também sinto prazer. Mas tanto um sentimento quanto o outro continuam sempre rasos demais, e intensos nunca são. Meus desejos são fracos demais, não conseguem me guiar. Num tronco se pode atravessar um rio, mas numa lasca de madeira não.',
    original:
      'Я пробовал везде мою силу. Вы мне советовали это, „чтоб узнать себя“. На пробах для себя и для показу, как и прежде во всю мою жизнь, она оказывалась беспредельною. На ваших глазах я снес пощечину от вашего брата; я признался в браке публично. Но к чему приложить эту силу — вот чего никогда не видел, не вижу и теперь, несмотря на ваши ободрения в Швейцарии, которым поверил. Я всё так же, как и всегда прежде, могу пожелать сделать доброе дело и ощущаю от того удовольствие; рядом желаю и злого и тоже чувствую удовольствие. Но и то и другое чувство по-прежнему всегда слишком мелко, а очень никогда не бывает. Мои желания слишком несильны; руководить не могут. На бревне можно переплыть реку, а на щепке нет.',
    parte: 'Terceira parte',
    capitulo: 'VIII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-demonios/3-08.txt',
    estados: { desilusao: 3, desesperanca: 2, orgulho: 2 },
    intensidade: 2,
    justificativa:
      'Tem força de sobra e nada que a mereça. Traduz o desencanto de quem não sofre por querer demais, e sim por já não conseguir querer nada até o fim.',
    situacao: 'aprovada',
  },
]
