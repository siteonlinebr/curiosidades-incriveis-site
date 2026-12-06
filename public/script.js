// =========================================================
// CURIOSIDADES INCRÍVEIS - SCRIPT OFICIAL
// =========================================================

// Artigos Oficiais existentes no portal
const articles = [
  {
    "id": "tardigrados-animais-quase-indestrutiveis",
    "title": "Os Ursos-d'Água Podem Sobreviver ao Fim do Mundo? A Ciência dos Animais Quase Indestrutíveis",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "5 min de leitura",
    "description": "Descubra como os tardígrados sobrevivem ao vácuo do espaço, radiação cósmica mortal, temperaturas de -272°C a 150°C e pressões extremas através da criptobiose.",
    "image": "images/artigo-tardigrados.jpg",
    "link": "artigos/tardigrados-animais-quase-indestrutiveis.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "paradoxo-de-fermi-grande-filtro",
    "title": "O Paradoxo de Fermi: Onde Estão os Extraterrestres e o Que É o 'Grande Filtro'?",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "6 min de leitura",
    "description": "Se o universo possui bilhões de anos e trilhões de planetas, onde estão todos? Entenda o Paradoxo de Fermi, a Equação de Drake e a teoria do Grande Filtro.",
    "image": "images/artigo-paradoxo-fermi.jpg",
    "link": "artigos/paradoxo-de-fermi-grande-filtro.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "singularidade-tecnologica-agi-inteligencia-artificial",
    "title": "O Que Acontece Quando a IA Superar a Mente Humana? A Corrida Rumo à AGI e a Singularidade Tecnológica",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "5 min de leitura",
    "description": "O que é Inteligência Artificial Geral (AGI), como funciona a Singularidade Tecnológica e o que a ciência da computação diz sobre o futuro da inteligência.",
    "image": "images/artigo-singularidade-ia.jpg",
    "link": "artigos/singularidade-tecnologica-agi-inteligencia-artificial.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "verdade-biblioteca-alexandria-destruicao",
    "title": "O Que Realmente Aconteceu com a Biblioteca de Alexandria? A Verdade Histórica por Trás do Mito",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "5 min de leitura",
    "description": "A Biblioteca de Alexandria não foi destruída em uma única noite de chamas. Descubra a história real, os mitos de Júlio César e os séculos de lento declínio.",
    "image": "images/artigo-biblioteca-alexandria.jpg",
    "link": "artigos/verdade-biblioteca-alexandria-destruicao.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "fossa-das-marianas-abismo-challenger-profundeza",
    "title": "O Que Existe no Fundo da Fossa das Marianas? Os Segredos do Ponto Mais Profundo do Planeta",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "5 min de leitura",
    "description": "A quase 11.000 metros de profundidade, a pressão esmagaria um tanque. Conheça a física, a vida alienígena e as explorações no Abismo Challenger.",
    "image": "images/artigo-fossa-marianas.jpg",
    "link": "artigos/fossa-das-marianas-abismo-challenger-profundeza.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "terra-parar-de-girar-5-segundos",
    "title": "O Que Aconteceria se a Terra Parasse de Girar por Apenas 5 Segundos?",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "5 min de leitura",
    "description": "Descubra o que a física, a geofísica e a inércia planetária revelam se a rotação da Terra travasse por 5 segundos: ventos supersônicos de 1.670 km/h, megatsunamis e o destino da civilização.",
    "image": "images/artigo-terra-parar.jpg",
    "link": "artigos/terra-parar-de-girar-5-segundos.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "como-golfinhos-dormem-sono-uni-hemisferico",
    "title": "Como os Golfinhos Dormem Sem Se Afogar? O Mistério do Sono de Meio Cérebro",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "5 min de leitura",
    "description": "Descubra como golfinhos e baleias dormem no mar sem se afogar: o sono uni-hemisférico de ondas lentas, a respiração voluntária e os segredos da neurobiologia marinha.",
    "image": "images/artigo-golfinhos-sono.jpg",
    "link": "artigos/como-golfinhos-dormem-sono-uni-hemisferico.html",
    "featured": true,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "o-que-acontece-ao-cair-buraco-negro-espaguetificacao",
    "title": "O Que Aconteceria se Você Caísse em um Buraco Negro? A Física da Espaguetificação",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "6 min de leitura",
    "description": "O que a relatividade geral e a astrofísica revelam sobre cair em um buraco negro: horizonte de eventos, forças de maré gravitacionais, dilatação temporal e espaguetificação.",
    "image": "images/artigo-buraco-negro.jpg",
    "link": "artigos/o-que-acontece-ao-cair-buraco-negro-espaguetificacao.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "computador-quantico-como-funciona-qubits-criptografia",
    "title": "Como Funciona um Computador Quântico? O Que São Qubits e o Fim das Senhas",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "5 min de leitura",
    "description": "Entenda como funcionam os computadores quânticos: superposição, emaranhamento, qubits, temperaturas quase no zero absoluto e o impacto na criptografia global.",
    "image": "images/artigo-computador-quantico.jpg",
    "link": "artigos/computador-quantico-como-funciona-qubits-criptografia.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "incidente-passagem-dyatlov-misterio-resolvido",
    "title": "O Incidente da Passagem Dyatlov: A Ciência Finalmente Explicou a Tragédia?",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "6 min de leitura",
    "description": "Em 1959, 9 esquiadores soviéticos morreram misteriosamente nos Montes Urais. Entenda as pistas, os mitos e como a física moderna finalmente explicou a tragédia.",
    "image": "images/artigo-passagem-dyatlov.jpg",
    "link": "artigos/incidente-passagem-dyatlov-misterio-resolvido.html",
    "featured": true,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "ilha-das-cobras-queimada-grande-perigosa-brasil",
    "title": "Ilha da Queimada Grande: Por Que a 'Ilha das Cobras' É Proibida pela Marinha?",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "5 min de leitura",
    "description": "A 35 km do litoral de SP, a Ilha da Queimada Grande abriga milhares de jararacas-ilhoas com veneno 5x mais potente. Descubra a história e a ciência da Ilha das Cobras.",
    "image": "images/artigo-ilha-queimada-grande.jpg",
    "link": "artigos/ilha-das-cobras-queimada-grande-perigosa-brasil.html",
    "featured": true,
    "recent": true,
    "popular": true,
    "quickFact": false
  },
  {
    "id": "rodovia-36-faixas-china",
    "title": "A Verdade por Trás da “Rodovia de 36 Faixas” que Parou a China: Mito Viral vs. Realidade",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "5 min de leitura",
    "description": "Entenda o que realmente aconteceu no famoso congestionamento das 36 faixas na China: a praça de pedágio de Wuzhuang, a Golden Week e a física real do tráfego.",
    "image": "images/artigo-rodovia-36-faixas.jpg",
    "link": "artigos/rodovia-36-faixas-china.html",
    "featured": true,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "polvo-tres-coracoes",
    "title": "O Mistério dos Polvos: 3 Corações, Sangue Azul e Inteligência de Outro Mundo",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "4 min de leitura",
    "description": "Por que o corpo de um polvo funciona de uma maneira tão diferente e dois de seus corações param quando ele nada?",
    "image": "images/artigo-polvo.jpg",
    "link": "artigos/polvo-tres-coracoes.html",
    "featured": true,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "abelhas-rostos",
    "title": "Abelhas Conseguem Reconhecer Rostos Humanos?",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "4 min de leitura",
    "description": "Pesquisas comprovam que insetos com cérebros minúsculos conseguem memorizar traços faciais usando processamento holístico.",
    "image": "images/artigo-abelhas.jpg",
    "link": "artigos/abelhas-rostos.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "animais-humanos-aproximacao",
    "title": "Eles Sentem o Que Sentimos? A ciência real por trás dos animais que se aproximam de nós",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "5 min de leitura",
    "description": "Descubra o que a etologia e a biologia comportamental revelam sobre encontros com animais: entre a curiosidade natural, a busca por recursos e os limites da convivência.",
    "image": "images/artigo-animais-humanos.jpg",
    "link": "artigos/animais-humanos-aproximacao.html",
    "featured": true,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "corvos-inteligencia",
    "title": "A Inteligência dos Corvos: Eles Guardam Rancor e Planejam o Futuro",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "4 min de leitura",
    "description": "Cientistas provaram que corvos reconhecem rostos de quem os prejudicou, passam esse rancor para filhotes e usam ferramentas complexas.",
    "image": "images/artigo-corvos.jpg",
    "link": "artigos/corvos-inteligencia.html",
    "featured": true,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "animal-imortal-agua-viva",
    "title": "O Único Animal Imortal da Terra: A Água-Viva Turritopsis Dohrnii",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "4 min de leitura",
    "description": "Conheça o animal que desafia a biologia: quando fica velha ou ferida, ela simplesmente rejuvenesce e volta a ser um pólipo jovem.",
    "image": "images/artigo-agua-viva.jpg",
    "link": "artigos/animal-imortal-agua-viva.html",
    "featured": false,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "camarao-mantis-soco",
    "title": "O Soco Supersônico do Camarão-Mantis que Ferve a Água",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "⚡ 3 min de leitura",
    "description": "Seu golpe veloz acelera mais rápido que uma bala calibre .22, gera luz por cavitação e produz calor similar à superfície solar.",
    "image": "images/artigo-mantis.jpg",
    "link": "artigos/camarao-mantis-soco.html",
    "featured": false,
    "recent": true,
    "popular": true,
    "quickFact": true
  },
  {
    "id": "dinossauros-aves-evolucao",
    "title": "Os Dinossauros Não Foram Extintos: Como as aves modernas guardam o legado dos gigantes pré-históricos",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "6 min de leitura",
    "description": "A fascinante biologia evolutiva: como uma linhagem de terópodes sobreviveu ao cataclismo de 66 milhões de anos atrás e deu origem a todas as aves modernas.",
    "image": "images/artigo-dinossauros-aves.jpg",
    "link": "artigos/dinossauros-aves-evolucao.html",
    "featured": true,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "exemplo-artigo",
    "title": "O Mistério das Profundezas: Criaturas que Desafiam a Biologia",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "5 min de leitura",
    "description": "Descubra como organismos sobrevivem à pressão esmagadora e à escuridão total no fundo dos oceanos.",
    "image": "images/artigo-destaque.jpg",
    "link": "artigos/exemplo-artigo.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "por-que-ceu-azul",
    "title": "Por Que o Céu É Azul? O Fenômeno que a Física Explica",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "4 min de leitura",
    "description": "O espalhamento de Rayleigh revela por que a luz solar pinta a nossa atmosfera de azul e dourado.",
    "image": "images/artigo-ceu.jpg",
    "link": "artigos/por-que-ceu-azul.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "som-mais-alto-krakatoa",
    "title": "O Som Mais Alto Já Ouvido na Terra: A Explosão do Krakatoa",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "4 min de leitura",
    "description": "Em 1883, a erupção do vulcão Krakatoa gerou uma onda sonora que deu 4 voltas completas no planeta e rompeu tímpanos a 64 km.",
    "image": "images/artigo-krakatoa.jpg",
    "link": "artigos/som-mais-alto-krakatoa.html",
    "featured": true,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "gelo-quente-estados-materia",
    "title": "Gelo Quente: Por Que a Água Congela a Mais de 100°C Sob Pressão Extrema",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "4 min de leitura",
    "description": "No coração de gigantes gasosos como Netuno e Urano existe gelo superiônico incandescente. Descubra a física inacreditável da água.",
    "image": "images/artigo-gelo-quente.jpg",
    "link": "artigos/gelo-quente-estados-materia.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "tempo-topo-montanha",
    "title": "Por Que o Tempo Passa Mais Rápido no Topo de Uma Montanha?",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "⚡ 3 min de leitura",
    "description": "A teoria da relatividade geral de Einstein na prática: a gravidade distorce o fluxo dos segundos e afeta até o GPS do seu celular.",
    "image": "images/artigo-tempo-montanha.jpg",
    "link": "artigos/tempo-topo-montanha.html",
    "featured": false,
    "recent": true,
    "popular": true,
    "quickFact": true
  },
  {
    "id": "internet-funciona",
    "title": "Como a Internet Realmente Funciona Debaixo dos Oceanos?",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "5 min de leitura",
    "description": "Quase 99% de todo o tráfego de dados intercontinental atravessa cabos de fibra óptica no fundo do mar.",
    "image": "images/artigo-internet.jpg",
    "link": "artigos/internet-funciona.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "bug-guerra-nuclear-1983",
    "title": "O Homem que Salvou o Mundo de um Bug de Computador em 1983",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "4 min de leitura",
    "description": "Stanislav Petrov confiou em sua intuição quando o sistema soviético apontou ataque de mísseis americanos que na verdade eram reflexos do Sol.",
    "image": "images/artigo-stanislav-bug.jpg",
    "link": "artigos/bug-guerra-nuclear-1983.html",
    "featured": true,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "sete-chaves-internet",
    "title": "As 7 Pessoas que Guardam as Chaves Mestras da Internet Mundial",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "4 min de leitura",
    "description": "Um ritual secreto da ICANN reúne especialistas para garantir a autenticidade do DNS que mantém o mundo online seguro.",
    "image": "images/artigo-chaves-internet.jpg",
    "link": "artigos/sete-chaves-internet.html",
    "featured": false,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "mecanismo-anticitera-computador",
    "title": "Mecanismo de Anticítera: O Primeiro Computador Analógico Tem Mais de 2.000 Anos",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "4 min de leitura",
    "description": "Engrenagens de bronze esculpidas na Grécia Antiga previam posições planetárias e eclipses com precisão milimétrica séculos antes de Cristo.",
    "image": "images/artigo-anticitera.jpg",
    "link": "artigos/mecanismo-anticitera-computador.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "virus-stuxnet-arma-digital",
    "title": "Stuxnet: O Primeiro Vírus Capaz de Destruir Máquinas Físicas no Mundo Real",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "⚡ 3 min de leitura",
    "description": "Como um código invisível infectou centrífugas nucleares iranianas sem estar conectado à internet e abriu a era da ciberguerra.",
    "image": "images/artigo-stuxnet.jpg",
    "link": "artigos/virus-stuxnet-arma-digital.html",
    "featured": false,
    "recent": true,
    "popular": true,
    "quickFact": true
  },
  {
    "id": "origem-palavras",
    "title": "A Fascinante Origem das Palavras que Falamos Todos os Dias",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "4 min de leitura",
    "description": "Termos comuns que guardam lendas curiosas, equívocos históricos e transformações linguísticas surpreendentes.",
    "image": "images/artigo-palavras.jpg",
    "link": "artigos/origem-palavras.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "guerra-dos-emus",
    "title": "A Grande Guerra dos Emus: Quando o Exército Australiano Perdeu Para Aves",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "⚡ 3 min de leitura",
    "description": "Em 1932, soldados armados com metralhadoras Lewis enfrentaram milhares de emus que destruíam plantações no deserto australiano.",
    "image": "images/artigo-emus.jpg",
    "link": "artigos/guerra-dos-emus.html",
    "featured": false,
    "recent": true,
    "popular": true,
    "quickFact": true
  },
  {
    "id": "epidemia-danca-1518",
    "title": "A Epidemia da Dança de 1518: Quando Centenas Dançaram Até a Morte",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "4 min de leitura",
    "description": "O misterioso surto em Estrasburgo que fez homens e mulheres dançarem freneticamente nas praças sem conseguir parar durante semanas.",
    "image": "images/artigo-epidemia-danca.jpg",
    "link": "artigos/epidemia-danca-1518.html",
    "featured": true,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "fogo-grego-arma-secreta",
    "title": "O Fogo Grego: A Terrível Arma Secreta Bizantina que Queimava na Água",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "4 min de leitura",
    "description": "O lança-chamas naval que salvou Constantinopla por séculos e cuja fórmula química foi guardada como segredo de Estado até sumir.",
    "image": "images/artigo-fogo-grego.jpg",
    "link": "artigos/fogo-grego-arma-secreta.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "adaga-tutancamon-meteorito",
    "title": "A Adaga de Tutancâmon Forjada com Ferro Vindo do Espaço",
    "category": "História",
    "categorySlug": "historia",
    "readingTime": "⚡ 3 min de leitura",
    "description": "Análises de raios-X comprovaram que a lâmina dourada da tumba do jovem faraó foi esculpida a partir de um meteorito metálico antes da Idade do Ferro.",
    "image": "images/artigo-adaga-tutancamon.jpg",
    "link": "artigos/adaga-tutancamon-meteorito.html",
    "featured": false,
    "recent": true,
    "popular": true,
    "quickFact": true
  },
  {
    "id": "lugares-incriveis",
    "title": "5 Lugares Mais Surpreendentes e Misteriosos da Terra",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "6 min de leitura",
    "description": "De cavernas de cristais gigantes a rios em ebulição natural: formações que parecem cenários de ficção científica.",
    "image": "images/artigo-mundo.jpg",
    "link": "artigos/lugares-incriveis.html",
    "featured": false,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "porta-do-inferno-darvaza",
    "title": "A Porta do Inferno: A Cratera de Darvaza que Queima Há Mais de 50 Anos",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "⚡ 3 min de leitura",
    "description": "No deserto do Turcomenistão, uma perfuração soviética falha deu origem a uma cratera em chamas perpétuas visível a quilômetros no escuro.",
    "image": "images/artigo-darvaza.jpg",
    "link": "artigos/porta-do-inferno-darvaza.html",
    "featured": false,
    "recent": true,
    "popular": true,
    "quickFact": true
  },
  {
    "id": "ponto-nemo-lugar-solitario",
    "title": "Ponto Nemo: O Ponto Mais Inacessível e Solitário do Planeta Terra",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "4 min de leitura",
    "description": "O local no oceano onde os seres humanos mais próximos são astronautas na órbita terrestre, transformado em cemitério oficial de naves espaciais.",
    "image": "images/artigo-ponto-nemo.jpg",
    "link": "artigos/ponto-nemo-lugar-solitario.html",
    "featured": true,
    "recent": false,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "lago-natron-petrificador",
    "title": "Lago Natron: As Águas Extremas que Transformam Animais em Estátuas",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "4 min de leitura",
    "description": "Com pH próximo ao da amônia e temperaturas que chegam a 60°C, este lago tanzaniano calcifica corpos com perfeição assustadora.",
    "image": "images/artigo-lago-natron.jpg",
    "link": "artigos/lago-natron-petrificador.html",
    "featured": false,
    "recent": true,
    "popular": false,
    "quickFact": false
  },
  {
    "id": "floresta-arvores-tortas-polonia",
    "title": "A Floresta Torta de Gryfino: O Enigma dos 400 Pinheiros Curvados na Polônia",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "4 min de leitura",
    "description": "Quatrocentos pinheiros crescem com uma curva idêntica de 90 graus na base sem que a ciência ou a história tenham chegado a um consenso.",
    "image": "images/artigo-floresta-torta.jpg",
    "link": "artigos/floresta-arvores-tortas-polonia.html",
    "featured": false,
    "recent": true,
    "popular": false,
    "quickFact": false
  }
];

// Fatos rápidos para o "Você Sabia?" e "Curiosidade Aleatória" (Restritos às 5 categorias oficiais)
const curiosities = [
  {
    "category": "Animais",
    "icon": "🐻",
    "fact": "Os tardígrados (ursos-d'água) conseguem expelir 97% da água do corpo e entrar em animação suspensa, sobrevivendo ao vácuo espacial e a temperaturas de -272°C.",
    "articleLink": "artigos/tardigrados-animais-quase-indestrutiveis.html"
  },
  {
    "category": "Ciência",
    "icon": "🪐",
    "fact": "A teoria do Grande Filtro sugere que o silêncio extraterrestre pode significar que toda civilização tecnológica se autodestrói antes de conseguir colonizar a galáxia.",
    "articleLink": "artigos/paradoxo-de-fermi-grande-filtro.html"
  },
  {
    "category": "Tecnologia",
    "icon": "🤖",
    "fact": "O conceito de Singularidade Tecnológica prevê o momento em que uma inteligência artificial será capaz de reprogramar e melhorar a si mesma em ciclos exponenciais.",
    "articleLink": "artigos/singularidade-tecnologica-agi-inteligencia-artificial.html"
  },
  {
    "category": "História",
    "icon": "📜",
    "fact": "Ao contrário da lenda popular, a Biblioteca de Alexandria não foi destruída em um incêndio de Júlio César, mas sim ao longo de mais de 400 anos de guerras e cortes de orçamento.",
    "articleLink": "artigos/verdade-biblioteca-alexandria-destruicao.html"
  },
  {
    "category": "Mundo",
    "icon": "🌊",
    "fact": "No fundo da Fossa das Marianas, a quase 11 km de profundidade, a pressão d'água ultrapassa 1.000 atmosferas — equivalente a um elefante equilibrado na ponta do seu polegar.",
    "articleLink": "artigos/fossa-das-marianas-abismo-challenger-profundeza.html"
  },
  {
    "category": "Ciência",
    "icon": "🌍",
    "fact": "Se a Terra parasse de girar por 5 segundos, a inércia arremessaria tudo que não está ancorado à rocha para o leste a 1.670 km/h, gerando ventos quatro vezes mais velozes que o maior furacão da história.",
    "articleLink": "artigos/terra-parar-de-girar-5-segundos.html"
  },
  {
    "category": "Animais",
    "icon": "🐬",
    "fact": "Golfinhos dormem desligando apenas um lado do cérebro por vez: enquanto um hemisfério descansa, o olho oposto vigia predadores e o corpo continua subindo à tona para respirar.",
    "articleLink": "artigos/como-golfinhos-dormem-sono-uni-hemisferico.html"
  },
  {
    "category": "Ciência",
    "icon": "🕳️",
    "fact": "Ao cair em um buraco negro, a diferença extrema de gravidade entre seus pés e sua cabeça esticaria seu corpo em um filamento contínuo de átomos no processo chamado espaguetificação.",
    "articleLink": "artigos/o-que-acontece-ao-cair-buraco-negro-espaguetificacao.html"
  },
  {
    "category": "Tecnologia",
    "icon": "⚛️",
    "fact": "O processador de um computador quântico opera a 15 millikelvin (-273,135°C), uma temperatura centenas de vezes mais fria do que o vácuo gelado do espaço interestelar.",
    "articleLink": "artigos/computador-quantico-como-funciona-qubits-criptografia.html"
  },
  {
    "category": "História",
    "icon": "🏔️",
    "fact": "Cientistas suíços resolveram o mistério de 60 anos do Incidente da Passagem Dyatlov usando modelos de física da neve adaptados do filme de animação Frozen da Disney.",
    "articleLink": "artigos/incidente-passagem-dyatlov-misterio-resolvido.html"
  },
  {
    "category": "Mundo",
    "icon": "🐍",
    "fact": "Isolada há 11 mil anos no litoral de São Paulo, a jararaca-ilhoa da Ilha da Queimada Grande desenvolveu um veneno até 5 vezes mais letal para paralisar aves no ar antes que caiam no mar.",
    "articleLink": "artigos/ilha-das-cobras-queimada-grande-perigosa-brasil.html"
  },
  {
    "category": "Animais",
    "icon": "🐙",
    "fact": "Polvos têm três corações e sangue azul à base de cobre. Quando nadam em alta velocidade, dois dos seus corações simplesmente param de bater para poupar energia.",
    "articleLink": "artigos/polvo-tres-coracoes.html"
  },
  {
    "category": "Animais",
    "icon": "🦅",
    "fact": "Corvos reconhecem rostos humanos individuais e guardam rancor por até 5 anos, ensinando seus filhotes e a colônia a atacarem quem os prejudicou.",
    "articleLink": "artigos/corvos-inteligencia.html"
  },
  {
    "category": "Animais",
    "icon": "🦐",
    "fact": "O golpe do camarão-mantis atinge a aceleração de uma bala de revólver e gera tanto calor que a água marinha ao redor ferve momentaneamente.",
    "articleLink": "artigos/camarao-mantis-soco.html"
  },
  {
    "category": "Animais",
    "icon": "🌊",
    "fact": "A água-viva Turritopsis dohrnii é biologicamente imortal: quando fica doente ou idosa, reverte suas células e volta a ser um filhote para recomeçar o ciclo da vida.",
    "articleLink": "artigos/animal-imortal-agua-viva.html"
  },
  {
    "category": "Ciência",
    "icon": "🌋",
    "fact": "A erupção do vulcão Krakatoa em 1883 gerou o som mais alto da história da humanidade: sua onda de choque percorreu o planeta Terra 4 vezes completas.",
    "articleLink": "artigos/som-mais-alto-krakatoa.html"
  },
  {
    "category": "Ciência",
    "icon": "⏱️",
    "fact": "Por causa da dilatação temporal de Einstein, o tempo passa ligeiramente mais rápido no topo de uma montanha do que na praia ao nível do mar.",
    "articleLink": "artigos/tempo-topo-montanha.html"
  },
  {
    "category": "Ciência",
    "icon": "🧊",
    "fact": "Nos núcleos de Urano e Netuno existe 'gelo quente': água superiônica comprimida a milhões de atmosferas que congela mesmo a milhares de graus Celsius.",
    "articleLink": "artigos/gelo-quente-estados-materia.html"
  },
  {
    "category": "Tecnologia",
    "icon": "🌐",
    "fact": "Quase 99% de todas as comunicações mundiais da internet viajam por mais de 1,4 milhão de km de cabos de fibra óptica depositados no fundo dos oceanos.",
    "articleLink": "artigos/internet-funciona.html"
  },
  {
    "category": "Tecnologia",
    "icon": "🚨",
    "fact": "Em 1983, o oficial soviético Stanislav Petrov salvou o mundo de uma guerra nuclear ao desconfiar de um alarme de satélite que na verdade era apenas reflexo do Sol em nuvens.",
    "articleLink": "artigos/bug-guerra-nuclear-1983.html"
  },
  {
    "category": "Tecnologia",
    "icon": "🔑",
    "fact": "A autoridade raiz do DNS mundial é protegida por 14 guardiões internacionais que guardam chaves físicas de metal em cofres biométricos subterrâneos.",
    "articleLink": "artigos/sete-chaves-internet.html"
  },
  {
    "category": "Tecnologia",
    "icon": "⚙️",
    "fact": "O Mecanismo de Anticítera, construído na Grécia Antiga há mais de 2.000 anos, usava mais de 30 engrenagens de bronze para calcular órbitas planetárias e eclipses.",
    "articleLink": "artigos/mecanismo-anticitera-computador.html"
  },
  {
    "category": "História",
    "icon": "🛡️",
    "fact": "Em 1932, a Austrália mobilizou soldados com metralhadoras contra 20 mil emus e perdeu a batalha após as aves adotarem táticas de fuga em velocidade.",
    "articleLink": "artigos/guerra-dos-emus.html"
  },
  {
    "category": "História",
    "icon": "🗡️",
    "fact": "A adaga cerimonial de Tutancâmon foi esculpida a partir de um meteorito metálico vindo do espaço séculos antes da humanidade dominar a fundição de ferro.",
    "articleLink": "artigos/adaga-tutancamon-meteorito.html"
  },
  {
    "category": "História",
    "icon": "🔥",
    "fact": "O fogo grego, arma naval secreta que salvou Bizâncio por 500 anos, queimava sobre a água do mar e sua fórmula química foi guardada tão bem que se perdeu para sempre.",
    "articleLink": "artigos/fogo-grego-arma-secreta.html"
  },
  {
    "category": "Mundo",
    "icon": "🔥",
    "fact": "A Cratera de Darvaza ('A Porta do Inferno'), no Turcomenistão, queima continuamente no deserto há mais de 50 anos alimentada por gás metano natural.",
    "articleLink": "artigos/porta-do-inferno-darvaza.html"
  },
  {
    "category": "Mundo",
    "icon": "🌊",
    "fact": "No Ponto Nemo, o local mais isolado da Terra, os humanos mais próximos não estão em terra firme, mas sim a bordo da Estação Espacial Internacional a 400 km de altura.",
    "articleLink": "artigos/ponto-nemo-lugar-solitario.html"
  },
  {
    "category": "Mundo",
    "icon": "🧂",
    "fact": "O Lago Natron na Tanzânia tem águas com pH tão alcalino que calcifica e mumifica animais que caem nele como estátuas perfeitas de sal.",
    "articleLink": "artigos/lago-natron-petrificador.html"
  },
  {
    "category": "Mundo",
    "icon": "🌲",
    "fact": "Na Floresta Torta de Gryfino, 400 pinheiros crescem com uma curva idêntica de 90 graus na base apontando para o norte desde a década de 1930.",
    "articleLink": "artigos/floresta-arvores-tortas-polonia.html"
  }
];

// Card Templates
const createFeatureCard = (article) => `
  <article class="feature-card searchable" data-category="${article.categorySlug}" style="--image: url('${article.image}')" data-search="${article.title} ${article.category} ${article.description}" onclick="if(!event.target.closest('a'))location.href='${article.link}'">
    <div class="card-content">
      <span class="tag">${article.category}</span>
      <h3><a href="${article.link}">${article.title}</a></h3>
      <p class="card-meta"><span>●</span>${article.readingTime}</p>
    </div>
  </article>`;

const createRecentCard = (article) => `
  <article class="recent-card searchable" data-category="${article.categorySlug}" data-search="${article.title} ${article.category} ${article.description}" onclick="if(!event.target.closest('a'))location.href='${article.link}'">
    <img src="${article.image}" alt="Imagem ilustrativa para: ${article.title}" loading="lazy" />
    <div>
      <span class="tag">${article.category}</span>
      <h3><a href="${article.link}">${article.title}</a></h3>
      <p>${article.description}</p>
    </div>
    <a class="arrow-link" href="${article.link}" aria-label="Ler ${article.title}">→</a>
  </article>`;

const createPopularCard = (article, index) => `
  <article class="popular-card searchable" data-category="${article.categorySlug}" data-search="${article.title} ${article.category} ${article.description}" onclick="if(!event.target.closest('a'))location.href='${article.link}'">
    <span class="popular-number">${String(index + 1).padStart(2, '0')}</span>
    <div>
      <span class="tag">${article.category}</span>
      <h3><a href="${article.link}">${article.title}</a></h3>
      <p>${article.readingTime}</p>
    </div>
  </article>`;

// Inicialização de Grids na Home
const featuredGrid = document.querySelector('#featured-grid');

// IDs dos 6 artigos para "Em Alta" (seleção diversificada mesclando clássicos marcantes com grandes temas)
const featuredArticleIds = [
  "polvo-tres-coracoes",                                     // Animais (3 corações e sangue azul)
  "som-mais-alto-krakatoa",                                  // Ciência (Explosão colossal do Krakatoa)
  "computador-quantico-como-funciona-qubits-criptografia",   // Tecnologia (Computação Quântica e Qubits)
  "adaga-tutancamon-meteorito",                              // História (Adaga de ferro forjada do espaço)
  "ilha-das-cobras-queimada-grande-perigosa-brasil",         // Mundo (A ilha proibida no litoral brasileiro)
  "terra-parar-de-girar-5-segundos"                          // Mundo / Ciência (A Terra parando por 5 segundos)
];

function renderHomeFeatured(category = 'all') {
  if (!featuredGrid) return;
  let items;
  if (category === 'all') {
    // 6 artigos selecionados com cara nova e grande impacto
    items = featuredArticleIds.map((id) => articles.find((a) => a.id === id)).filter(Boolean);
  } else {
    // Limita aos 6 artigos da categoria no index mantendo a grade 3x2 equilibrada
    items = articles.filter((a) => a.categorySlug === category).slice(0, 6);
  }
  featuredGrid.innerHTML = items.map(createFeatureCard).join('');
}

if (featuredGrid) {
  renderHomeFeatured('all');
}

const recentList = document.querySelector('#recent-list');
if (recentList) {
  recentList.innerHTML = articles.filter((a) => a.recent).map(createRecentCard).join('');
}

const popularGrid = document.querySelector('#popular-grid');
if (popularGrid) {
  popularGrid.innerHTML = articles.filter((a) => a.popular).map(createPopularCard).join('');
}

// Ano do rodapé
const yearElement = document.querySelector('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =========================================================
// ALTERNÂNCIA DE TEMA CLARO / ESCURO (SELETOR VISUAL PÍLULA)
// =========================================================
const root = document.documentElement;
const savedTheme = localStorage.getItem('ci-theme');

function applyTheme(themeName) {
  if (themeName === 'light') {
    root.dataset.theme = 'light';
    localStorage.setItem('ci-theme', 'light');
  } else {
    delete root.dataset.theme;
    localStorage.setItem('ci-theme', 'dark');
  }
  updateThemeUI();
}

function updateThemeUI() {
  const isLight = root.dataset.theme === 'light';

  // Atualiza controles no formato de pílula
  document.querySelectorAll('.theme-switch').forEach((sw) => {
    const lightBtn = sw.querySelector('[data-theme-choice="light"]');
    const darkBtn = sw.querySelector('[data-theme-choice="dark"]');
    if (lightBtn) lightBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    if (darkBtn) darkBtn.setAttribute('aria-pressed', isLight ? 'false' : 'true');
  });

  // Atualiza botões legados caso existam
  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.setAttribute('aria-label', isLight ? 'Ativar modo escuro' : 'Ativar modo claro');
  });
}

// Aplica tema salvo logo na inicialização
if (savedTheme === 'light') {
  root.dataset.theme = 'light';
}
updateThemeUI();

// Eventos e delegação para cliques no seletor de tema
document.addEventListener('click', (e) => {
  const choiceBtn = e.target.closest('.theme-switch-btn');
  if (choiceBtn) {
    e.preventDefault();
    const choice = choiceBtn.dataset.themeChoice;
    applyTheme(choice);
    return;
  }

  // Se o usuário clicar na área da pílula fora dos botões, alterna entre os dois
  const switchBox = e.target.closest('.theme-switch');
  if (switchBox && !choiceBtn) {
    e.preventDefault();
    const currentIsLight = root.dataset.theme === 'light';
    applyTheme(currentIsLight ? 'dark' : 'light');
    return;
  }

  // Compatibilidade com botões legados
  const legacyToggle = e.target.closest('.theme-toggle');
  if (legacyToggle) {
    e.preventDefault();
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    return;
  }
});

// =========================================================
// TICKER DINÂMICO "VOCÊ SABIA?" (COM TOOLTIP DESKTOP E BOTTOM SHEET MOBILE)
// =========================================================
const tickerBar = document.querySelector('.ticker-bar');
const tickerContent = document.querySelector('#ticker-content');
const tickerNext = document.querySelector('#ticker-next');
let currentTickerIndex = 0;

// Elementos interativos dinâmicos (Tooltip no desktop e Bottom Sheet no mobile)
let tickerTooltipEl = null;
let tickerSheetOverlay = null;

if (tickerBar) {
  // Cria Tooltip Desktop
  tickerTooltipEl = document.createElement('div');
  tickerTooltipEl.className = 'ticker-tooltip';
  tickerTooltipEl.setAttribute('role', 'tooltip');
  tickerBar.appendChild(tickerTooltipEl);

  // Cria Bottom Sheet Mobile
  tickerSheetOverlay = document.createElement('div');
  tickerSheetOverlay.className = 'ticker-sheet-overlay';
  tickerSheetOverlay.innerHTML = `
    <div class="ticker-bottom-sheet" role="dialog" aria-modal="true">
      <div class="ticker-sheet-handle"></div>
      <div class="ticker-sheet-header">
        <span class="ticker-sheet-badge" id="sheet-category">💡 VOCÊ SABIA?</span>
        <button type="button" class="ticker-sheet-close" id="sheet-close" aria-label="Fechar">✕</button>
      </div>
      <div class="ticker-sheet-text" id="sheet-text"></div>
      <div class="ticker-sheet-action">
        <a class="button button-primary" id="sheet-link" href="#">Ler matéria completa →</a>
      </div>
    </div>
  `;
  document.body.appendChild(tickerSheetOverlay);

  // Fecha Bottom Sheet ao clicar no fundo ou no botão fechar
  tickerSheetOverlay.addEventListener('click', (e) => {
    if (e.target === tickerSheetOverlay || e.target.closest('#sheet-close')) {
      tickerSheetOverlay.classList.remove('is-open');
    }
  });
}

function updateTickerFullView(item) {
  if (tickerTooltipEl) {
    tickerTooltipEl.innerHTML = `
      <div class="ticker-tooltip-header">
        <span>${item.icon} ${item.category} • Fato Completo</span>
        <span>💡 Toque ou clique</span>
      </div>
      <div class="ticker-tooltip-body">${item.fact}</div>
      <a class="ticker-tooltip-link" href="${item.articleLink}">Ler artigo sobre ${item.category} →</a>
    `;
  }

  if (tickerSheetOverlay) {
    const sheetCat = tickerSheetOverlay.querySelector('#sheet-category');
    const sheetText = tickerSheetOverlay.querySelector('#sheet-text');
    const sheetLink = tickerSheetOverlay.querySelector('#sheet-link');
    if (sheetCat) sheetCat.innerHTML = `${item.icon} ${item.category} • Você Sabia?`;
    if (sheetText) sheetText.textContent = item.fact;
    if (sheetLink) sheetLink.href = item.articleLink;
  }
}

function showTickerFact(index) {
  if (!tickerContent) return;
  const item = curiosities[index % curiosities.length];
  tickerContent.style.opacity = '0';
  setTimeout(() => {
    tickerContent.innerHTML = `<span>${item.icon} <strong>${item.category}:</strong> ${item.fact}</span>`;
    tickerContent.setAttribute('title', 'Clique para ver o fato completo');
    tickerContent.style.opacity = '1';
    updateTickerFullView(item);
  }, 200);
}

if (tickerContent) {
  showTickerFact(0);
  setInterval(() => {
    currentTickerIndex = (currentTickerIndex + 1) % curiosities.length;
    showTickerFact(currentTickerIndex);
  }, 9000);

  // Desktop Hover: abre e fecha tooltip
  tickerContent.addEventListener('mouseenter', () => {
    if (window.innerWidth > 768 && tickerTooltipEl) {
      tickerTooltipEl.classList.add('is-active');
    }
  });

  tickerBar?.addEventListener('mouseleave', () => {
    if (tickerTooltipEl) {
      tickerTooltipEl.classList.remove('is-active');
    }
  });

  // Mobile / Click: abre folha rápida no rodapé
  tickerContent.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      tickerSheetOverlay?.classList.add('is-open');
    } else {
      // No desktop, clique também alterna o tooltip
      tickerTooltipEl?.classList.toggle('is-active');
    }
  });
}

if (tickerNext) {
  tickerNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentTickerIndex = (currentTickerIndex + 1) % curiosities.length;
    showTickerFact(currentTickerIndex);
  });
}

// =========================================================
// CARD INTERATIVO: CURIOSIDADE ALEATÓRIA (SURPREENDA-ME)
// =========================================================
const surpriseBadge = document.querySelector('#surprise-badge');
const surpriseFact = document.querySelector('#surprise-fact');
const surpriseLink = document.querySelector('#surprise-link');
const surpriseBtn = document.querySelector('#surprise-btn');

let lastSurpriseIndex = -1;

function rollRandomFact() {
  if (!surpriseFact) return;
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * curiosities.length);
  } while (newIndex === lastSurpriseIndex && curiosities.length > 1);
  lastSurpriseIndex = newIndex;

  const item = curiosities[newIndex];
  surpriseFact.style.opacity = '0';
  surpriseFact.style.transform = 'translateY(4px)';

  setTimeout(() => {
    if (surpriseBadge) {
      surpriseBadge.innerHTML = `${item.icon} ${item.category}`;
    }
    surpriseFact.textContent = `"${item.fact}"`;
    if (surpriseLink) {
      surpriseLink.href = item.articleLink;
      surpriseLink.textContent = `Explorar artigo em ${item.category} →`;
    }
    surpriseFact.style.opacity = '1';
    surpriseFact.style.transform = 'translateY(0)';
  }, 200);
}

if (surpriseBtn) {
  surpriseBtn.addEventListener('click', rollRandomFact);
  rollRandomFact();
}

// Modal global de Curiosidade Aleatória para páginas sem a caixa #curiosidade-aleatoria
let surpriseModalEl = null;
let lastModalSurpriseIndex = -1;

function getPathPrefix() {
  return /\/(artigos|noticias)\//.test(window.location.pathname) ? '../' : '';
}

function resolveRelativeLink(link) {
  if (!link || /^(https?:|mailto:|tel:|#|\/)/.test(link)) return link;
  const prefix = getPathPrefix();
  if (!prefix) return link;
  return link.startsWith('../') ? link : `${prefix}${link}`;
}

function ensureSurpriseModal() {
  if (surpriseModalEl) return surpriseModalEl;

  const overlay = document.createElement('div');
  overlay.className = 'surprise-modal-overlay';
  overlay.id = 'surprise-global-modal';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('aria-labelledby', 'surprise-modal-title');

  overlay.innerHTML = `
    <div class="surprise-modal-box">
      <div class="surprise-modal-top">
        <div class="surprise-modal-kicker" id="surprise-modal-title">
          <span>🎲 Curiosidade Aleatória</span>
          <span aria-hidden="true">•</span>
          <span class="surprise-modal-cat" id="surprise-modal-cat"></span>
        </div>
        <button class="modal-close-btn" type="button" id="surprise-modal-close" aria-label="Fechar curiosidade">✕</button>
      </div>
      <p class="surprise-modal-fact" id="surprise-modal-fact"></p>
      <div class="surprise-modal-actions">
        <button class="surprise-btn" type="button" id="surprise-modal-reroll">🎲 Sortear outra</button>
        <button class="surprise-modal-copy" type="button" id="surprise-modal-copy">📋 Copiar fato</button>
      </div>
      <div class="surprise-modal-footer">
        <a class="surprise-link" id="surprise-modal-link" href="#">Explorar artigo completo →</a>
        <span class="surprise-modal-hint">Pressione ESC para fechar</span>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  surpriseModalEl = overlay;

  const closeBtn = overlay.querySelector('#surprise-modal-close');
  const rerollBtn = overlay.querySelector('#surprise-modal-reroll');
  const copyBtn = overlay.querySelector('#surprise-modal-copy');

  closeBtn.addEventListener('click', closeSurpriseModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSurpriseModal();
  });

  rerollBtn.addEventListener('click', () => {
    rollModalFact(true);
  });

  copyBtn.addEventListener('click', () => {
    const factEl = overlay.querySelector('#surprise-modal-fact');
    const text = factEl ? factEl.textContent.replace(/^"|"$/g, '').trim() : '';
    if (!text) return;

    const showCopied = () => {
      copyBtn.textContent = '✓ Copiado!';
      setTimeout(() => {
        copyBtn.textContent = '📋 Copiar fato';
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`${text} — Curiosidades Incríveis`).then(showCopied).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = `${text} — Curiosidades Incríveis`;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showCopied();
      } catch (err) {
        // Ignora falha de área de transferência
      }
      document.body.removeChild(ta);
    }
  });

  return overlay;
}

function rollModalFact(animate = false) {
  if (!surpriseModalEl || !Array.isArray(curiosities) || curiosities.length === 0) return;

  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * curiosities.length);
  } while (newIndex === lastModalSurpriseIndex && curiosities.length > 1);
  lastModalSurpriseIndex = newIndex;

  const item = curiosities[newIndex];
  const catEl = surpriseModalEl.querySelector('#surprise-modal-cat');
  const factEl = surpriseModalEl.querySelector('#surprise-modal-fact');
  const linkEl = surpriseModalEl.querySelector('#surprise-modal-link');

  const applyContent = () => {
    if (catEl) catEl.textContent = `${item.icon} ${item.category}`;
    if (factEl) factEl.textContent = `"${item.fact}"`;
    if (linkEl) {
      linkEl.href = resolveRelativeLink(item.articleLink);
      linkEl.textContent = `Explorar artigo em ${item.category} →`;
    }
  };

  if (animate && factEl) {
    factEl.style.opacity = '0';
    factEl.style.transform = 'translateY(4px)';
    setTimeout(() => {
      applyContent();
      factEl.style.opacity = '1';
      factEl.style.transform = 'translateY(0)';
    }, 150);
  } else {
    applyContent();
  }
}

function openSurpriseModal() {
  const overlay = ensureSurpriseModal();
  rollModalFact(false);
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const rerollBtn = overlay.querySelector('#surprise-modal-reroll');
  if (rerollBtn) rerollBtn.focus();
}

function closeSurpriseModal() {
  if (!surpriseModalEl) return;
  surpriseModalEl.classList.remove('is-open');
  surpriseModalEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Botões "🎲 Curiosidade" na barra de navegação funcionam em TODAS as páginas
document.querySelectorAll('.nav-surprise-btn, .drawer-surprise-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const box = document.querySelector('#curiosidade-aleatoria');
    if (box) {
      e.preventDefault();
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      rollRandomFact();
      closeMobileDrawer();
    } else {
      e.preventDefault();
      closeMobileDrawer();
      openSurpriseModal();
    }
  });
});

// =========================================================
// FILTRO RÁPIDO DE CATEGORIAS NA HOME
// =========================================================
const homeFilterPills = document.querySelectorAll('.home-filters .filter-pill');
if (homeFilterPills.length > 0 && featuredGrid) {
  homeFilterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      homeFilterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const selected = pill.dataset.category || 'all';
      renderHomeFeatured(selected);
    });
  });
}

// =========================================================
// MENU MOBILE GAVETA (DRAWER)
// =========================================================
const menuToggle = document.querySelector('.menu-toggle') || document.querySelector('.menu-button');
const mobileDrawer = document.querySelector('#mobile-drawer');
const drawerOverlay = document.querySelector('#drawer-overlay');
const drawerClose = document.querySelector('#drawer-close');

function openMobileDrawer() {
  if (mobileDrawer && drawerOverlay) {
    mobileDrawer.classList.add('is-open');
    drawerOverlay.classList.add('is-open');
    document.body.classList.add('drawer-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'true');
    }
  }
}

function closeMobileDrawer() {
  if (mobileDrawer && drawerOverlay) {
    mobileDrawer.classList.remove('is-open');
    drawerOverlay.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }
}

if (menuToggle) {
  menuToggle.addEventListener('click', openMobileDrawer);
}
if (drawerClose) {
  drawerClose.addEventListener('click', closeMobileDrawer);
}
if (drawerOverlay) {
  drawerOverlay.addEventListener('click', closeMobileDrawer);
}
if (mobileDrawer) {
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });
}

// =========================================================
// DROPDOWN DESKTOP DE CATEGORIAS
// =========================================================
const navDropdown = document.querySelector('.nav-dropdown');
if (navDropdown) {
  const trigger = navDropdown.querySelector('.nav-dropdown-trigger');
  if (trigger) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      navDropdown.classList.toggle('is-active');
    });
  }
  document.addEventListener('click', () => {
    navDropdown.classList.remove('is-active');
  });
}

// =========================================================
// ELEMENTO DE EXPLORAÇÃO NA NAVBAR (ESTRELA & DROPDOWN - OPÇÃO 1)
// =========================================================
const navExploreTrigger = document.querySelector('#nav-explore-trigger');
const navExploreMenu = document.querySelector('#nav-explore-menu');

function closeNavExplore() {
  if (navExploreMenu) {
    navExploreMenu.classList.remove('is-open');
  }
  if (navExploreTrigger) {
    navExploreTrigger.classList.remove('is-active');
    navExploreTrigger.setAttribute('aria-expanded', 'false');
  }
}

function openNavExplore() {
  if (typeof closeSearch === 'function') closeSearch();
  if (navExploreMenu) {
    navExploreMenu.classList.add('is-open');
  }
  if (navExploreTrigger) {
    navExploreTrigger.classList.add('is-active');
    navExploreTrigger.setAttribute('aria-expanded', 'true');
  }
}

if (navExploreTrigger && navExploreMenu) {
  navExploreTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navExploreMenu.classList.contains('is-open');
    if (isOpen) {
      closeNavExplore();
    } else {
      openNavExplore();
    }
  });

  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-explore-wrapper')) {
      closeNavExplore();
    }
  });

  // Fecha com a tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNavExplore();
    }
  });

  // Rolagem suave e navegação fluida ao clicar nas opções
  navExploreMenu.querySelectorAll('.nav-explore-item').forEach((item) => {
    item.addEventListener('click', (e) => {
      const href = item.getAttribute('href') || '';
      const hashIndex = href.indexOf('#');
      if (hashIndex !== -1) {
        const hash = href.slice(hashIndex);
        const isHomePage = window.location.pathname === '/' ||
                           window.location.pathname.endsWith('/index.html') ||
                           (!window.location.pathname.includes('/artigos') && !window.location.pathname.endsWith('.html'));
        if (isHomePage) {
          const target = document.querySelector(hash);
          if (target) {
            e.preventDefault();
            closeNavExplore();
            target.scrollIntoView({ behavior: 'smooth' });
            if (window.history && window.history.pushState) {
              window.history.pushState(null, null, hash);
            }
            return;
          }
        }
      }
      closeNavExplore();
    });
  });
}

// =========================================================
// =========================================================
// =========================================================
// PAINEL DE PESQUISA RÁPIDA UNIFICADA (ARTIGOS + NOTÍCIAS)
// =========================================================
const CI_OFFICIAL_NEWS_CATALOG = [
  {
    "id": "openai-compra-chips-ia-google-relato",
    "slug": "openai-compra-chips-ia-google-relato",
    "title": "OpenAI planeja comprar chips de IA do Google, diz reportagem",
    "summary": "Relato publicado pelo The Information e repercutido pela Reuters aponta possível compra de chips do Google pela OpenAI, mas as empresas não confirmaram o acordo.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-openai-chips-google-ia.jpg",
    "link": "noticias/openai-compra-chips-ia-google-relato.html"
  },
  {
    "id": "macbook-pro-m6-bateria-desempenho-novidades",
    "slug": "macbook-pro-m6-bateria-desempenho-novidades",
    "title": "MacBook Pro M6 promete até 24 horas de bateria: o que muda?",
    "summary": "O novo MacBook Pro de 14 polegadas traz chip M6, conectividade Wi-Fi 7 e ganhos de desempenho anunciados pela Apple. Veja o que muda e quando chega às lojas.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-macbook-pro-m6-bateria.jpg",
    "link": "noticias/macbook-pro-m6-bateria-desempenho-novidades.html"
  },
  {
    "id": "google-genie-4-mundos-interativos-ia",
    "slug": "google-genie-4-mundos-interativos-ia",
    "title": "Google Genie 4 cria mundos interativos a partir de comandos",
    "summary": "O modelo experimental da Google DeepMind gera simulações interativas com movimento e áudio em tempo real, mas o acesso inicial ainda é restrito.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-google-genie-4-mundos-interativos.jpg",
    "link": "noticias/google-genie-4-mundos-interativos-ia.html"
  },
  {
    "id": "siri-ai-portugues-recursos-dispositivos",
    "slug": "siri-ai-portugues-recursos-dispositivos",
    "title": "Siri com IA chega ao português: o que muda nos aparelhos Apple?",
    "summary": "A nova Siri AI passou a oferecer suporte a português na versão beta. Veja os recursos anunciados e os requisitos para usar a novidade.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-siri-ai-portugues-apple.jpg",
    "link": "noticias/siri-ai-portugues-recursos-dispositivos.html"
  },
  {
    "id": "diferenca-votos-lula-flavio-eleicoes-2026",
    "slug": "diferenca-votos-lula-flavio-eleicoes-2026",
    "title": "Quantos votos separaram Lula e Flávio Bolsonaro em 2026?",
    "summary": "No segundo turno das Eleições 2026, Lula recebeu 64,26 milhões de votos e Flávio Bolsonaro, 59,83 milhões. Veja a diferença confirmada pelo TSE.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-diferenca-votos-eleicoes-2026.jpg",
    "link": "noticias/diferenca-votos-lula-flavio-eleicoes-2026.html"
  },
  {
    "id": "fungo-gigante-dianjunus-rex-linhagem-65-milhoes-anos",
    "slug": "fungo-gigante-dianjunus-rex-linhagem-65-milhoes-anos",
    "title": "Fungo gigante de 50 cm tem linhagem de 65 milhões de anos",
    "summary": "Uma espécie de fungo encontrada na China pode formar estruturas reprodutivas de até 50 centímetros e 2,2 quilos. A análise genética indica que sua linhagem surgiu há cerca de 65 milhões de anos.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-fungo-gigante-dianjunus-rex.jpg",
    "link": "noticias/fungo-gigante-dianjunus-rex-linhagem-65-milhoes-anos.html"
  },
  {
    "id": "naufragio-4500-anos-costa-turquia-vasos-antigos",
    "slug": "naufragio-4500-anos-costa-turquia-vasos-antigos",
    "title": "Naufrágio de 4.500 anos é investigado na costa da Turquia",
    "summary": "Vasos encontrados no fundo do mar perto da costa turca podem indicar um naufrágio de cerca de 4.500 anos. A datação ainda é preliminar e o estudo acadêmico completo não foi publicado.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-naufragio-idade-bronze-turquia.jpg",
    "link": "noticias/naufragio-4500-anos-costa-turquia-vasos-antigos.html"
  },
  {
    "id": "como-particula-parecida-virus-se-monta-sem-molde",
    "slug": "como-particula-parecida-virus-se-monta-sem-molde",
    "title": "Como uma partícula parecida com vírus se monta sem molde",
    "summary": "Uma equipe acompanhou, em nível molecular, como uma partícula experimental semelhante a um vírus se forma a partir de 60 unidades de proteína. O estudo pode ajudar a compreender processos relevantes para pesquisas de vacinas e antivirais.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-montagem-particula-semelhante-virus.jpg",
    "link": "noticias/como-particula-parecida-virus-se-monta-sem-molde.html"
  },
  {
    "id": "como-justificar-ausencia-eleicoes-2026-e-titulo",
    "slug": "como-justificar-ausencia-eleicoes-2026-e-titulo",
    "title": "Não vai votar hoje? Saiba como justificar a ausência",
    "summary": "Quem está fora do município eleitoral pode justificar pelo e-Título até as 17h. Depois, é possível pedir justificativa em até 60 dias.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "1 min de leitura",
    "image": "images/noticia-justificar-ausencia-eleicoes-2026.jpg",
    "link": "noticias/como-justificar-ausencia-eleicoes-2026-e-titulo.html"
  },
  {
    "id": "ate-que-horas-pode-votar-eleicoes-2026-fila-17h",
    "slug": "ate-que-horas-pode-votar-eleicoes-2026-fila-17h",
    "title": "Até que horas pode votar? Quem está na fila às 17h tem direito",
    "summary": "A votação vai até as 17h, mas quem já estiver na fila nesse horário pode votar. Entenda a regra oficial do TSE.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "1 min de leitura",
    "image": "images/noticia-fila-votacao-17h-eleicoes-2026.jpg",
    "link": "noticias/ate-que-horas-pode-votar-eleicoes-2026-fila-17h.html"
  },
  {
    "id": "quem-e-leandra-guedes-prefeita-ituiutaba-janones",
    "slug": "quem-e-leandra-guedes-prefeita-ituiutaba-janones",
    "title": "Quem é Leandra Guedes: trajetória da prefeita de Ituiutaba e o caso envolvendo André Janones",
    "summary": "Frequentemente pesquisada como 'Leandra Janones', a administradora foi assessora e companheira do deputado federal antes de se eleger prefeita; caso recente envolve medidas protetivas e veementes negativas.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "4 min de leitura",
    "image": "images/noticia-quem-e-leandra-guedes-janones.jpg",
    "link": "noticias/quem-e-leandra-guedes-prefeita-ituiutaba-janones.html"
  },
  {
    "id": "stf-suspende-licenca-mina-ouro-xingu",
    "slug": "stf-suspende-licenca-mina-ouro-xingu",
    "title": "Por que o STF suspendeu a licença de uma mina no Xingu?",
    "summary": "O STF suspendeu provisoriamente a licença de instalação do projeto da Belo Sun, no Pará, após questionamentos sobre estudos ambientais e consulta a povos indígenas.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-stf-suspende-licenca-mina-ouro-xingu.png",
    "link": "noticias/stf-suspende-licenca-mina-ouro-xingu.html"
  },
  {
    "id": "tse-cobra-igualdade-meta-eleicoes-2026",
    "slug": "tse-cobra-igualdade-meta-eleicoes-2026",
    "title": "Por que o TSE cobrou igualdade da Meta nas eleições?",
    "summary": "O TSE ouviu a Meta após questionamentos sobre distribuição de conteúdo político e anúncios; a empresa diz ter cumprido a determinação e nega favorecimento.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-tse-meta-igualdade-eleicoes-2026.jpg",
    "link": "noticias/tse-cobra-igualdade-meta-eleicoes-2026.html"
  },
  {
    "id": "vale-javari-transporte-eleitores-segundo-turno",
    "slug": "vale-javari-transporte-eleitores-segundo-turno",
    "title": "Por que aldeias do Vale do Javari enfrentam barreiras para votar?",
    "summary": "A Justiça Eleitoral negou um pedido de transporte para eleitores de 44 aldeias do Vale do Javari; o tribunal citou prazos e desafios logísticos.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-vale-javari-transporte-eleitores.jpg",
    "link": "noticias/vale-javari-transporte-eleitores-segundo-turno.html"
  },
  {
    "id": "ea-fecha-bioware-cancela-proximo-mass-effect",
    "slug": "ea-fecha-bioware-cancela-proximo-mass-effect",
    "title": "EA anuncia fechamento da BioWare e cancela o desenvolvimento do próximo Mass Effect",
    "summary": "A Electronic Arts anunciou o fechamento da BioWare e o encerramento do desenvolvimento inicial de um novo Mass Effect, em uma reestruturação que prioriza menos projetos de grande escala.",
    "category": "Games",
    "categorySlug": "games",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-bioware-fechamento-mass-effect.jpg",
    "link": "noticias/ea-fecha-bioware-cancela-proximo-mass-effect.html"
  },
  {
    "id": "google-playground-criar-jogos-por-texto-sem-programar",
    "slug": "google-playground-criar-jogos-por-texto-sem-programar",
    "title": "Google apresenta Playground, plataforma para criar jogos por texto sem programar",
    "summary": "A plataforma experimental do Google permite descrever uma ideia em texto, criar um jogo, testá-lo e compartilhá-lo. O acesso inicial é limitado aos Estados Unidos e a maiores de 18 anos.",
    "category": "Games",
    "categorySlug": "games",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-google-playground-criar-jogos-por-texto.jpg",
    "link": "noticias/google-playground-criar-jogos-por-texto-sem-programar.html"
  },
  {
    "id": "steam-next-fest-demos-gratuitas-outubro-2026",
    "slug": "steam-next-fest-demos-gratuitas-outubro-2026",
    "title": "Steam Next Fest oferece milhares de demos gratuitas até 26 de outubro",
    "summary": "A edição de outubro do Steam Next Fest reúne demonstrações gratuitas de jogos ainda em desenvolvimento e traz filtros para facilitar a descoberta de títulos por gênero, tema e recursos.",
    "category": "Games",
    "categorySlug": "games",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-steam-next-fest-demos-gratuitas-outubro-2026.jpg",
    "link": "noticias/steam-next-fest-demos-gratuitas-outubro-2026.html"
  },
  {
    "id": "james-webb-detecta-atmosfera-vapor-agua-exoplaneta",
    "slug": "james-webb-detecta-atmosfera-vapor-agua-exoplaneta",
    "title": "Telescópio James Webb detecta atmosfera espessa com vapor de água em exoplaneta a 48 anos-luz",
    "summary": "Dados do Telescópio Espacial James Webb confirmam atmosfera densa com vapor de água e dióxido de carbono em super-Terra rochosa na zona temperada de uma anã vermelha, abrindo nova fase na busca por habitabilidade.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "4 min de leitura",
    "image": "images/noticia-james-webb-exoplaneta-agua.jpg",
    "link": "noticias/james-webb-detecta-atmosfera-vapor-agua-exoplaneta.html"
  },
  {
    "id": "fim-escala-6x1-duas-folgas-40-horas",
    "slug": "fim-escala-6x1-duas-folgas-40-horas",
    "title": "Fim da escala 6x1: quando começam as duas folgas e o limite de 40 horas",
    "summary": "A emenda constitucional prevê dois dias de descanso remunerado por semana e reduz a jornada máxima em etapas: 42 horas a partir de dezembro de 2026 e 40 horas a partir de dezembro de 2027.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "5 min de leitura",
    "image": "images/noticia-fim-escala-6x1-duas-folgas-40-horas.jpg",
    "link": "noticias/fim-escala-6x1-duas-folgas-40-horas.html"
  },
  {
    "id": "fossil-nanotyrannus-jodi-leilao-2026",
    "slug": "fossil-nanotyrannus-jodi-leilao-2026",
    "title": "Fóssil raro de dinossauro parente do T. rex será leiloado por até US$ 9 milhões",
    "summary": "Um esqueleto de Nanotyrannus, com crânio quase completo e cerca de 70% do esqueleto preservado, está em exposição antes de um leilão estimado entre US$ 6 milhões e US$ 9 milhões. A venda também levanta uma questão: fósseis raros devem ficar em coleções privadas ou em instituições públicas?",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "4 min de leitura",
    "image": "images/noticia-fossil-nanotyrannus-jodi-leilao-2026.jpg",
    "link": "noticias/fossil-nanotyrannus-jodi-leilao-2026.html"
  },
  {
    "id": "china-propoe-controles-exportacao-tecnologias-ia",
    "slug": "china-propoe-controles-exportacao-tecnologias-ia",
    "title": "China propõe controles para exportação de 23 tecnologias de inteligência artificial",
    "summary": "A China propôs incluir 23 tecnologias ligadas à inteligência artificial em uma lista de exportações controladas, dentro de uma revisão mais ampla que envolve 40 tecnologias. A proposta ainda está em consulta pública, e o acesso a serviços por aplicativos, sites e APIs foi tratado de forma diferente da transferência da tecnologia.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "4 min de leitura",
    "image": "images/noticia-china-controles-exportacao-tecnologias-ia.jpg",
    "link": "noticias/china-propoe-controles-exportacao-tecnologias-ia.html"
  },
  {
    "id": "sonda-hera-detecta-asteroide-didymos-2026",
    "slug": "sonda-hera-detecta-asteroide-didymos-2026",
    "title": "Sonda europeia Hera observa pela primeira vez o sistema de asteroides que vai investigar",
    "summary": "A missão Hera, da Agência Espacial Europeia, identificou seu destino como um pequeno ponto de luz a cerca de 236.500 km. A sonda vai investigar Didymos e sua pequena lua Dimorphos, atingida pela missão DART em um teste de defesa planetária.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "4 min de leitura",
    "image": "images/noticia-sonda-hera-detecta-asteroide-didymos-2026.jpg",
    "link": "noticias/sonda-hera-detecta-asteroide-didymos-2026.html"
  },
  {
    "id": "morre-ator-rj-mitte-breaking-bad",
    "slug": "morre-ator-rj-mitte-breaking-bad",
    "title": "Morre aos 34 anos o ator RJ Mitte, astro de Breaking Bad e ativista pela inclusão",
    "summary": "O ator norte-americano Roy Frank 'RJ' Mitte III, consagrado mundialmente pelo papel de Walter White Jr. (Flynn) na série Breaking Bad, faleceu aos 34 anos no Texas. Colegas de elenco como Bryan Cranston e Aaron Paul prestaram homenagens emocionadas ao artista e defensor dos direitos de pessoas com deficiência.",
    "category": "Entretenimento",
    "categorySlug": "entretenimento",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-morre-ator-rj-mitte-breaking-bad.jpg",
    "link": "noticias/morre-ator-rj-mitte-breaking-bad.html"
  },
  {
    "id": "caes-grandes-envelhecimento-molecular-dna",
    "slug": "caes-grandes-envelhecimento-molecular-dna",
    "title": "Estudo encontra pistas no DNA para explicar por que cães grandes envelhecem mais rápido",
    "summary": "Uma análise de amostras de 894 cães encontrou sinais de envelhecimento molecular acelerado nos animais maiores. O resultado ajuda a investigar a diferença de longevidade entre portes, mas não explica sozinho todos os fatores envolvidos.",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-caes-grandes-envelhecimento-molecular-dna.jpg",
    "link": "noticias/caes-grandes-envelhecimento-molecular-dna.html"
  },
  {
    "id": "tecnologia-registra-historia-celulas-dna-embriao",
    "slug": "tecnologia-registra-historia-celulas-dna-embriao",
    "title": "Tecnologia registra no DNA a história das células durante o desenvolvimento de um embrião",
    "summary": "Uma técnica chamada DNA Typewriter registrou a linhagem de células durante o desenvolvimento de um embrião de camundongo, ajudando pesquisadores a reconstruir como diferentes tecidos se formam ao longo do tempo.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-dna-typewriter-linhagem-celular.jpg",
    "link": "noticias/tecnologia-registra-historia-celulas-dna-embriao.html"
  },
  {
    "id": "rover-perseverance-recorde-distancia-marte",
    "slug": "rover-perseverance-recorde-distancia-marte",
    "title": "Rover da NASA bate recorde ao percorrer mais de 45 quilômetros em Marte",
    "summary": "O Perseverance percorreu 45,22 quilômetros na superfície marciana e superou o recorde anterior do rover Opportunity. A navegação autônoma ajudou o veículo a atravessar terrenos difíceis sem depender de comandos detalhados a cada movimento.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-rover-perseverance-recorde-distancia-marte.jpg",
    "link": "noticias/rover-perseverance-recorde-distancia-marte.html"
  },
  {
    "id": "microsoft-chip-maia-300-ia",
    "slug": "microsoft-chip-maia-300-ia",
    "title": "Microsoft apresenta o chip de IA Maia 300 e planeja expansão em escala para 2027",
    "summary": "O Maia 300 foi projetado para executar tarefas pesadas de inteligência artificial e auxiliar a Microsoft a ampliar sua eficiência em data centers.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-microsoft-chip-maia-300-ia.jpg",
    "link": "noticias/microsoft-chip-maia-300-ia.html"
  },
  {
    "id": "reguladores-fiscalizam-ia-bancos",
    "slug": "reguladores-fiscalizam-ia-bancos",
    "title": "Reguladores intensificam fiscalização sobre o uso de inteligência artificial no setor bancário",
    "summary": "Autoridades financeiras nos Estados Unidos e Europa investigam governança de modelos autônomos, auditoria de decisões e resposta a incidentes cibernéticos.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-reguladores-fiscalizam-ia-bancos.jpg",
    "link": "noticias/reguladores-fiscalizam-ia-bancos.html"
  },
  {
    "id": "volantis-laser-conexao-chips-ia",
    "slug": "volantis-laser-conexao-chips-ia",
    "title": "Startup capta US$ 88 milhões para acelerar conexão entre chips de IA usando luz laser",
    "summary": "A Volantis desenvolve interconexões ópticas com lasers VCSEL para conectar processadores a dezenas de chips de memória, superando gargalos elétricos tradicionais.",
    "category": "Tecnologia",
    "categorySlug": "tecnologia",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-volantis-laser-conexao-chips-ia.jpg",
    "link": "noticias/volantis-laser-conexao-chips-ia.html"
  },
  {
    "id": "gears-of-war-e-day-lancamento",
    "slug": "gears-of-war-e-day-lancamento",
    "title": "Gears of War: E-Day retorna às origens da saga e chega aos jogadores de Xbox e PC",
    "summary": "Novo capítulo revive o Dia da Emergência sob a perspectiva de Marcus Fenix e Dominic Santiago, marcando o retorno às raízes do combate tático.",
    "category": "Games",
    "categorySlug": "games",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-gears-of-war-e-day-lancamento.jpg",
    "link": "noticias/gears-of-war-e-day-lancamento.html"
  },
  {
    "id": "star-wars-galactic-racer-lancamento",
    "slug": "star-wars-galactic-racer-lancamento",
    "title": "Star Wars: Galactic Racer leva disputas de alta velocidade e podracers aos consoles e PC",
    "summary": "Aventura de corrida coloca os jogadores no circuito clandestino da Liga Galáctica, com pilotagem de speeders, landspeeders e podracers no universo Star Wars.",
    "category": "Games",
    "categorySlug": "games",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-star-wars-galactic-racer-lancamento.jpg",
    "link": "noticias/star-wars-galactic-racer-lancamento.html"
  },
  {
    "id": "castlevania-belmonts-curse-lancamento",
    "slug": "castlevania-belmonts-curse-lancamento",
    "title": "Novo Castlevania coloca Rose Belmont em uma Paris medieval tomada por monstros",
    "summary": "Belmont’s Curse traz aventura 2D de exploração desenvolvida em colaboração com os estúdios de Dead Cells para PlayStation, Xbox, Switch e PC.",
    "category": "Games",
    "categorySlug": "games",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-castlevania-belmonts-curse-lancamento.jpg",
    "link": "noticias/castlevania-belmonts-curse-lancamento.html"
  },
  {
    "id": "brasil-eleicao-segundo-turno-campanhas",
    "slug": "brasil-eleicao-segundo-turno-campanhas",
    "title": "Lula e Flávio Bolsonaro intensificam agendas em São Paulo antes do segundo turno",
    "summary": "Candidatos concentram esforços na capital paulista em busca de apoios municipais e eleitores indecisos para a votação marcada para 25 de outubro.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-brasil-eleicao-segundo-turno-campanhas.jpg",
    "link": "noticias/brasil-eleicao-segundo-turno-campanhas.html"
  },
  {
    "id": "reino-unido-uniao-europeia-reaproximacao",
    "slug": "reino-unido-uniao-europeia-reaproximacao",
    "title": "Reino Unido propõe cúpula em Bruxelas para aprofundar cooperação com a União Europeia",
    "summary": "Governo britânico busca pactos práticos em comércio agroalimentar, energia e mobilidade de jovens; debates sobre interferências externas repercutem politicamente.",
    "category": "Política",
    "categorySlug": "politica",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-reino-unido-uniao-europeia-reaproximacao.jpg",
    "link": "noticias/reino-unido-uniao-europeia-reaproximacao.html"
  },
  {
    "id": "cerebro-humano-novos-neuronios-adultos",
    "slug": "cerebro-humano-novos-neuronios-adultos",
    "title": "Neurociência debate se o cérebro humano continua gerando novos neurônios na vida adulta",
    "summary": "Revisão publicada na Nature examina estudos divergentes sobre neurogênese adulta e os desafios técnicos para identificar células jovens no hipocampo maduro.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-cerebro-humano-novos-neuronios-adultos.jpg",
    "link": "noticias/cerebro-humano-novos-neuronios-adultos.html"
  },
  {
    "id": "nobel-quimica-moleculas-imagens-espelhadas",
    "slug": "nobel-quimica-moleculas-imagens-espelhadas",
    "title": "Nobel de Química premia pesquisas pioneiras sobre quiralidade e moléculas espelhadas",
    "summary": "Henri Kagan e Kenso Soai são laureados por desvendar como reações químicas podem favorecer uma entre duas formas simétricas de uma mesma molécula.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-nobel-quimica-moleculas-imagens-espelhadas.jpg",
    "link": "noticias/nobel-quimica-moleculas-imagens-espelhadas.html"
  },
  {
    "id": "nobel-fisica-neutrinos-icecube-antartida",
    "slug": "nobel-fisica-neutrinos-icecube-antartida",
    "title": "Por que cientistas enterraram um telescópio a 2,5 km sob o gelo do Polo Sul? O mistério do IceCube",
    "summary": "O observatório IceCube, com sensores a 2.500 metros sob a calota polar do Polo Sul, captura neutrinos de alta energia de regiões extremas do Universo.",
    "category": "Ciência",
    "categorySlug": "ciencia",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-nobel-fisica-neutrinos-icecube-antartida.jpg",
    "link": "noticias/nobel-fisica-neutrinos-icecube-antartida.html"
  },
  {
    "id": "tartaruga-jonathan-194-anos-genetica",
    "slug": "tartaruga-jonathan-194-anos-genetica",
    "title": "Tartaruga Jonathan, estimada em 194 anos, oferece pistas biológicas sobre a longevidade",
    "summary": "Sequenciamento genético do animal terrestre mais velho do mundo revela variantes em vias de reparo de DNA e proteção contra o envelhecimento celular.",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-tartaruga-jonathan-194-anos-genetica.jpg",
    "link": "noticias/tartaruga-jonathan-194-anos-genetica.html"
  },
  {
    "id": "carcacas-elefantes-ecossistema-savana",
    "slug": "carcacas-elefantes-ecossistema-savana",
    "title": "Carcaças de elefantes alteram nutrientes e vegetação da savana por quase uma década",
    "summary": "Estudo no Parque Nacional Kruger comprova que a decomposição de grandes animais cria pontos de enriquecimento de fósforo e pastagem duradoura no solo.",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-carcacas-elefantes-ecossistema-savana.jpg",
    "link": "noticias/carcacas-elefantes-ecossistema-savana.html"
  },
  {
    "id": "fossil-egito-nova-especie-crocodiliano",
    "slug": "fossil-egito-nova-especie-crocodiliano",
    "title": "Fóssil egípcio de 50 milhões de anos é reclassificado como nova espécie de crocodiliano",
    "summary": "Tomografia computadorizada do crânio encontrado perto do Cairo revela características anatômicas únicas e batiza o predador pré-histórico Herugavialis cairensis.",
    "category": "Animais",
    "categorySlug": "animais",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-fossil-egito-nova-especie-crocodiliano.jpg",
    "link": "noticias/fossil-egito-nova-especie-crocodiliano.html"
  },
  {
    "id": "expedicao-pista-aviao-amelia-earhart",
    "slug": "expedicao-pista-aviao-amelia-earhart",
    "title": "Expedição investiga possível pista sobre o avião desaparecido de Amelia Earhart no Pacífico",
    "summary": "Arqueólogos marinhos viajam ao atol de Nikumaroro para checar anomalia submersa em lagoa que pode corresponder a destroços do Lockheed Electra de 1937.",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-expedicao-pista-aviao-amelia-earhart.jpg",
    "link": "noticias/expedicao-pista-aviao-amelia-earhart.html"
  },
  {
    "id": "fmi-riscos-economia-global-ia-divida-conflitos",
    "slug": "fmi-riscos-economia-global-ia-divida-conflitos",
    "title": "FMI alerta para riscos globais ligados a eventual correção em IA, dívida e conflitos",
    "summary": "Fundo Monetário Internacional projeta crescimento global de 3,1% em 2026, mas adverte que choque em investimentos tecnológicos poderia subtrair 1,1% do PIB até 2028.",
    "category": "Mundo",
    "categorySlug": "mundo",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-fmi-riscos-economia-global-ia-divida-conflitos.jpg",
    "link": "noticias/fmi-riscos-economia-global-ia-divida-conflitos.html"
  },
  {
    "id": "cyberpunk-2077-filme-live-action-paramount",
    "slug": "cyberpunk-2077-filme-live-action-paramount",
    "title": "Filme live-action de Cyberpunk 2077 entra em desenvolvimento inicial com a Paramount",
    "summary": "Adaptação cinematográfica do universo de Night City é desenvolvida em parceria com a CD Projekt RED e o produtor Lorenzo di Bonaventura.",
    "category": "Entretenimento",
    "categorySlug": "entretenimento",
    "readingTime": "2 min de leitura",
    "image": "images/noticia-cyberpunk-2077-filme-live-action-paramount.jpg",
    "link": "noticias/cyberpunk-2077-filme-live-action-paramount.html"
  },
  {
    "id": "novidades-streaming-musica-filmes-outubro-2026",
    "slug": "novidades-streaming-musica-filmes-outubro-2026",
    "title": "Guia da semana reúne documentário sobre Norm Macdonald, Tenzing e estreias do streaming",
    "summary": "Semana traz documentário de Judd Apatow na Netflix, a biografia épica Tenzing no Apple TV, produções da Marvel e novos lançamentos musicais.",
    "category": "Entretenimento",
    "categorySlug": "entretenimento",
    "readingTime": "3 min de leitura",
    "image": "images/noticia-novidades-streaming-musica-filmes-outubro-2026.jpg",
    "link": "noticias/novidades-streaming-musica-filmes-outubro-2026.html"
  }
];

function getUnifiedSearchCatalog() {
  const items = [];
  
  // 1. Artigos Oficiais
  if (typeof articles !== 'undefined' && Array.isArray(articles)) {
    articles.forEach(a => {
      items.push({
        type: 'artigo',
        typeLabel: 'Artigo',
        typeBadgeClass: 'article',
        id: a.id,
        title: a.title,
        category: a.category,
        categorySlug: a.categorySlug || 'geral',
        description: a.description || '',
        readingTime: a.readingTime || '4 min',
        image: a.image,
        link: a.link,
        slug: a.id
      });
    });
  }

  // 2. Notícias Oficiais (usa window.CI_NEWS se disponível, senão catálogo embutido)
  const sourceNews = (window.CI_NEWS && Array.isArray(window.CI_NEWS.items) && window.CI_NEWS.items.length > 0)
    ? window.CI_NEWS.items
    : CI_OFFICIAL_NEWS_CATALOG;

  sourceNews.forEach(n => {
    items.push({
      type: 'noticia',
      typeLabel: 'Notícia',
      typeBadgeClass: 'news',
      id: n.id,
      title: n.title,
      category: n.category,
      categorySlug: n.categorySlug || 'noticias',
      description: n.summary || '',
      readingTime: n.readingTime || '3 min',
      image: n.image,
      link: n.link || `noticias/${n.slug}.html`,
      slug: n.slug
    });
  });

  return items;
}

const searchTriggers = document.querySelectorAll('.search-trigger, .icon-button[aria-label="Pesquisar"], .icon-button[title*="Pesquisar"]');
const searchPanel = document.querySelector('.search-panel');
const searchInput = document.querySelector('#search-input');
const searchClose = document.querySelector('.search-close');
const searchMessage = document.querySelector('.search-message');
const searchLiveResults = document.querySelector('#search-live-results');
const searchSuggestions = document.querySelector('#search-suggestions');

function closeSearch() {
  if (!searchPanel) return;
  searchPanel.classList.remove('is-open');
  searchPanel.setAttribute('aria-hidden', 'true');
  searchTriggers.forEach(t => t.setAttribute('aria-expanded', 'false'));
  document.body.classList.remove('search-open');
  if (searchInput) searchInput.value = '';
  if (searchLiveResults) searchLiveResults.innerHTML = '';
  if (searchSuggestions) searchSuggestions.style.display = '';
  if (searchMessage) searchMessage.textContent = 'Pesquise entre artigos e notícias ou escolha um tema sugerido acima.';
  document.querySelectorAll('.searchable').forEach((item) => (item.hidden = false));
}

function executeLiveSearch(query) {
  const term = query.trim().toLowerCase();
  if (!term) {
    if (searchLiveResults) searchLiveResults.innerHTML = '';
    if (searchSuggestions) searchSuggestions.style.display = '';
    if (searchMessage) searchMessage.textContent = 'Pesquise entre artigos e notícias ou escolha um tema sugerido acima.';
    return;
  }

  if (searchSuggestions) searchSuggestions.style.display = 'none';

  const allItems = getUnifiedSearchCatalog();

  // Busca inteligente em título, categoria, descrição/resumo, tipo e slugs
  const tokens = term.split(/\s+/).filter(Boolean);
  const matches = allItems.filter((item) => {
    const haystack = `${item.title} ${item.category} ${item.description} ${item.typeLabel} ${item.id || ''} ${item.slug || ''}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });

  const isInNoticiasDir = window.location.pathname.includes('/noticias/');

  if (searchMessage) {
    searchMessage.textContent = matches.length > 0
      ? `${matches.length} resultado(s) encontrado(s) entre artigos e notícias:`
      : `Nenhum resultado encontrado para "${query}". Tente termos como 'inteligência artificial', 'polvo', 'games' ou 'ciência'.`;
  }

  if (searchLiveResults) {
    if (matches.length > 0) {
      searchLiveResults.innerHTML = matches.slice(0, 8).map((item) => {
        let finalLink = item.link;
        let finalImg = item.image;

        if (isInNoticiasDir) {
          if (item.type === 'noticia') {
            finalLink = `${item.slug}.html`;
          } else {
            finalLink = item.link.startsWith('../') ? item.link : `../${item.link}`;
          }
          finalImg = finalImg.startsWith('../') ? finalImg : `../${finalImg}`;
        }

        const badgeIcon = item.type === 'noticia' ? '📰' : '📖';

        return `
          <a class="search-result-card" href="${finalLink}">
            <img src="${finalImg}" alt="${item.title}" loading="lazy" />
            <div class="search-result-info">
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 2px;">
                <span class="search-badge ${item.typeBadgeClass}">${badgeIcon} ${item.typeLabel}</span>
                <span class="search-result-category">${item.category} • ${item.readingTime}</span>
              </div>
              <div class="search-result-title">${item.title}</div>
            </div>
            <span class="search-result-arrow">→</span>
          </a>
        `;
      }).join('');
    } else {
      searchLiveResults.innerHTML = '';
    }
  }
}

// Vincula todos os botões de pesquisa (desktop e mobile)
if (searchTriggers.length > 0 && searchPanel) {
  searchTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof closeNavExplore === 'function') closeNavExplore();
      searchPanel.classList.add('is-open');
      searchPanel.setAttribute('aria-hidden', 'false');
      trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('search-open');
      if (searchInput) {
        searchInput.focus();
        if (!searchInput.value.trim() && searchLiveResults) searchLiveResults.innerHTML = '';
      }
    });
  });
}

if (searchClose) {
  searchClose.addEventListener('click', closeSearch);
}

// Chips de recomendação e busca rápida
document.querySelectorAll('.search-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const q = chip.dataset.query || chip.textContent.replace(/^[^\w]+/, '').trim();
    if (searchInput) {
      searchInput.value = q;
      searchInput.focus();
      executeLiveSearch(q);
    }
  });
});

if (searchInput) {
  searchInput.addEventListener('input', () => {
    executeLiveSearch(searchInput.value);
  });
}

// Fecha ao clicar fora da caixa de busca
if (searchPanel) {
  searchPanel.addEventListener('click', (e) => {
    if (e.target === searchPanel) {
      closeSearch();
    }
  });
}

// Atalhos de teclado globais: Escape (fecha busca/modal), Ctrl+K / Cmd+K e "/" (abre busca)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (surpriseModalEl && surpriseModalEl.classList.contains('is-open')) {
      closeSurpriseModal();
      return;
    }
    if (searchPanel && searchPanel.classList.contains('is-open')) {
      closeSearch();
      return;
    }
  }

  const target = e.target;
  const isTypingField = target && (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable
  );

  const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
  const isSlash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingField;

  if ((isCtrlK || isSlash) && searchPanel) {
    e.preventDefault();
    if (surpriseModalEl && surpriseModalEl.classList.contains('is-open')) {
      closeSurpriseModal();
    }
    if (typeof closeNavExplore === 'function') closeNavExplore();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    searchTriggers.forEach((t) => t.setAttribute('aria-expanded', 'true'));
    document.body.classList.add('search-open');
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }
});

// Modais de Rodapé (Contato e Privacidade)
const contactBtn = document.querySelector('#footer-contact-btn');
const privacyBtn = document.querySelector('#footer-privacy-btn');
const contactModal = document.querySelector('#contact-modal');
const privacyModal = document.querySelector('#privacy-modal');

function openModal(modal) {
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

if (contactBtn && contactModal) {
  contactBtn.addEventListener('click', () => openModal(contactModal));
}
if (privacyBtn && privacyModal) {
  privacyBtn.addEventListener('click', () => openModal(privacyModal));
}

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.closeModal;
    const modal = document.getElementById(targetId);
    closeModal(modal);
  });
});

document.querySelectorAll('.modal-overlay').forEach((overlay) => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal(overlay);
    }
  });
});

// Copiar e-mail no modal de contato com 1 clique
const copyEmailBtn = document.querySelector('#copy-email-action');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('contatocuriosidadesincriveis6@gmail.com').then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copiado! ✓';
      copyEmailBtn.style.background = '#4ade80';
      copyEmailBtn.style.color = '#0b1020';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
        copyEmailBtn.style.background = '';
        copyEmailBtn.style.color = '';
      }, 2500);
    });
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeSearch();
    closeMobileDrawer();
    closeModal(contactModal);
    closeModal(privacyModal);
  }
});

// =========================================================
// BARRA DE PROGRESSO DE LEITURA (READING PROGRESS BAR)
// =========================================================
(function initReadingProgressBar() {
  const progressBar = document.createElement('div');
  progressBar.className = 'reading-progress-bar';
  progressBar.id = 'reading-progress-bar';
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  }, { passive: true });
})();

// =========================================================
// CÁPSULA LATERAL FLUTUANTE DE REDES SOCIAIS & BOTÃO VOLTAR AO TOPO
// =========================================================
(function initFloatingInteractions() {
  const path = window.location.pathname;
  const isHome = path === '/' || path.endsWith('/index.html') || (!path.includes('artigos') && !path.includes('.html'));

  // 1. Botão Voltar ao Topo: criado exclusivamente em páginas de catálogo e artigos (nunca no index.html)
  let scrollTopBtn = null;
  if (!isHome) {
    scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.id = 'scroll-top-btn';
    scrollTopBtn.setAttribute('type', 'button');
    scrollTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    scrollTopBtn.setAttribute('title', 'Voltar ao início da página');
    scrollTopBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>`;
    document.body.appendChild(scrollTopBtn);

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 2. Cápsula Lateral Flutuante de Redes Sociais
  const pill = document.createElement('div');
  pill.className = 'floating-social-pill';
  pill.id = 'floating-social-pill';
  pill.setAttribute('aria-label', 'Redes sociais oficiais');

  pill.innerHTML = `
    <span class="floating-social-badge">SEGUIR</span>
    <div class="floating-social-links">
      <div class="floating-social-item">
        <a class="floating-social-btn" href="https://www.facebook.com/people/Curiosidades-Incr%C3%ADveis/61591860702460/?ref=PROFILE_EDIT_xav_ig_profile_page_web#" target="_blank" rel="noopener noreferrer" aria-label="Facebook Oficial">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        </a>
        <span class="floating-social-tooltip">Facebook</span>
      </div>
      <div class="floating-social-item">
        <a class="floating-social-btn" href="https://www.instagram.com/curiosidades.incriveis6" target="_blank" rel="noopener noreferrer" aria-label="Instagram Oficial">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <span class="floating-social-tooltip">Instagram</span>
      </div>
    </div>
  `;
  document.body.appendChild(pill);

  // 3. Sincronização de Visibilidade ao Rolar
  let areElementsVisible = false;
  function updateFloatingVisibility() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPos = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const threshold = totalHeight > 0 ? Math.max(totalHeight * 0.3, 450) : 450;

    if (scrollPos > threshold) {
      if (!areElementsVisible) {
        pill.classList.add('is-visible');
        if (scrollTopBtn) scrollTopBtn.classList.add('is-visible');
        areElementsVisible = true;
      }
    } else {
      if (areElementsVisible) {
        pill.classList.remove('is-visible');
        if (scrollTopBtn) scrollTopBtn.classList.remove('is-visible');
        areElementsVisible = false;
      }
    }
  }

  window.addEventListener('scroll', updateFloatingVisibility, { passive: true });
  window.addEventListener('touchmove', updateFloatingVisibility, { passive: true });
  document.addEventListener('scroll', updateFloatingVisibility, { passive: true });
  updateFloatingVisibility();
})();

// =========================================================
// FILTRO DINÂMICO DE CATEGORIAS EM ARTIGOS.HTML
// =========================================================
function normalizeCategorySlug(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const ARTICLE_CATEGORY_LABELS = {
  ciencia: 'Ciência',
  espaco: 'Espaço',
  historia: 'História',
  tecnologia: 'Tecnologia',
  animais: 'Animais',
  mundo: 'Mundo'
};

function filterArticlesPage(catSlug) {
  const cards = document.querySelectorAll('.articles-grid .article-card, .featured-article');
  const pills = document.querySelectorAll('.category-bar .category-pill');
  const countLabel = document.getElementById('articles-count-label');
  const normalizedTarget = normalizeCategorySlug(catSlug);

  pills.forEach((p) => {
    const href = p.getAttribute('href') || '';
    if ((!normalizedTarget && (href.endsWith('artigos.html') || href === '#')) || (normalizedTarget && href.includes(`categoria=${normalizedTarget}`))) {
      p.classList.add('active');
    } else {
      p.classList.remove('active');
    }
  });

  let visibleCount = 0;
  cards.forEach((card) => {
    const rawCat = card.dataset.category || card.querySelector('.card-category')?.textContent || card.querySelector('.article-category')?.textContent || '';
    const cat = normalizeCategorySlug(rawCat);
    if (!normalizedTarget || cat.includes(normalizedTarget)) {
      card.style.display = '';
      visibleCount += 1;
    } else {
      card.style.display = 'none';
    }
  });

  if (countLabel) {
    const suffix = visibleCount === 1 ? 'artigo' : 'artigos';
    if (normalizedTarget) {
      const catName = ARTICLE_CATEGORY_LABELS[normalizedTarget] || normalizedTarget;
      countLabel.textContent = `${visibleCount} ${suffix} em ${catName}`;
    } else {
      countLabel.textContent = `${visibleCount} ${suffix}`;
    }
  }
}

const categoryPills = document.querySelectorAll('.category-bar .category-pill');
if (categoryPills.length > 0) {
  categoryPills.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const href = pill.getAttribute('href') || '';
      const match = href.match(/categoria=([^&]+)/);
      const catSlug = match ? match[1] : '';

      const newUrl = catSlug ? `artigos.html?categoria=${catSlug}` : 'artigos.html';
      window.history.pushState({ category: catSlug }, '', newUrl);

      filterArticlesPage(catSlug);
    });
  });

  window.addEventListener('popstate', () => {
    const urlP = new URLSearchParams(window.location.search);
    filterArticlesPage(urlP.get('categoria') || '');
  });
}

const urlParams = new URLSearchParams(window.location.search);
const catParam = urlParams.get('categoria');
if (catParam || document.querySelector('.articles-grid')) {
  filterArticlesPage(catParam || '');
}

// =========================================================
// CONTADOR AO VIVO DE COMUNIDADE (INSTAGRAM @curiosidades.incriveis6)
// =========================================================
(function initFollowerCounter() {
  const counterEl = document.getElementById('live-follower-counter');
  if (!counterEl) return;

  // Número base atual de seguidores (atualizado para 61.000!)
  const BASE_FOLLOWERS = 61000;
  
  // Variação orgânica sutil baseada no tempo do dia (simulação de pulso contínuo)
  const now = new Date();
  const dayMinutes = now.getHours() * 60 + now.getMinutes();
  const organicVariation = Math.floor(dayMinutes / 5); // ritmo de crescimento ativo
  const targetCount = BASE_FOLLOWERS + organicVariation;

  let currentCount = Math.max(0, targetCount - 80); // começa ligeiramente abaixo para a animação
  const duration = 750; // animação inicial ágil
  const startTime = performance.now();

  function formatNumber(num) {
    return '+' + num.toLocaleString('pt-BR');
  }

  function easeOutExpo(x) {
    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
  }

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutExpo(progress);

    const val = Math.floor(currentCount + (targetCount - currentCount) * easedProgress);
    counterEl.textContent = formatNumber(val);

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      counterEl.textContent = formatNumber(targetCount);
      // Pulso orgânico mais rápido (a cada 1.5 a 3.5 segundos) com micro-incrementos
      setupOrganicTick(targetCount);
    }
  }

  function setupOrganicTick(count) {
    let runningCount = count;
    function scheduleNext() {
      // Intervalo mais dinâmico para contabilizar mais seguidores ao passar do tempo
      const delay = Math.floor(Math.random() * (3500 - 1500)) + 1500;
      setTimeout(() => {
        const increment = Math.random() > 0.65 ? 2 : 1;
        runningCount += increment;
        if (counterEl) {
          counterEl.textContent = formatNumber(runningCount);
          // Efeito de flash suave verde ao subir
          counterEl.style.color = '#4ade80';
          setTimeout(() => {
            if (counterEl) counterEl.style.color = '#ffffff';
          }, 600);
        }
        scheduleNext();
      }, delay);
    }
    scheduleNext();
  }

  requestAnimationFrame(updateCounter);
})();

// =========================================================
// SEÇÃO "🧭 CONTINUE EXPLORANDO" NOS ARTIGOS
// =========================================================
(function initContinueExplorando() {
  const bodyContainer = document.querySelector('.article-body-container');
  if (!bodyContainer) return;

  // Evita duplicidade se a seção já estiver presente
  if (document.getElementById('continue-explorando')) return;

  const shareFooter = bodyContainer.querySelector('.article-share-footer');
  if (!shareFooter) return;

  // Identifica o slug do artigo atual a partir do pathname da URL
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const rawFile = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';
  const currentSlug = rawFile.replace(/\.html$/, '');

  // Localiza o artigo atual no acervo
  const currentArticle = typeof articles !== 'undefined'
    ? articles.find((a) => a.id === currentSlug || a.link.includes(currentSlug))
    : null;

  if (typeof articles === 'undefined' || !Array.isArray(articles)) return;

  // Pool de candidatos excluindo o artigo atual
  const candidatePool = articles.filter(
    (a) => a.id !== currentSlug && !a.link.includes(currentSlug)
  );

  let selectedRecommendations = [];

  if (currentArticle) {
    const sameCat = candidatePool.filter(
      (a) => a.categorySlug === currentArticle.categorySlug
    );
    const otherCat = candidatePool.filter(
      (a) => a.categorySlug !== currentArticle.categorySlug
    );

    // Prioriza 2 da mesma categoria e 1 de outra categoria para variedade e engajamento
    if (sameCat.length >= 2) {
      selectedRecommendations.push(sameCat[0], sameCat[1]);
      if (otherCat.length > 0) {
        selectedRecommendations.push(otherCat[0]);
      } else if (sameCat.length > 2) {
        selectedRecommendations.push(sameCat[2]);
      }
    } else if (sameCat.length === 1) {
      selectedRecommendations.push(sameCat[0]);
      if (otherCat.length >= 2) {
        selectedRecommendations.push(otherCat[0], otherCat[1]);
      } else {
        selectedRecommendations.push(...otherCat);
      }
    } else {
      selectedRecommendations.push(...otherCat.slice(0, 3));
    }
  }

  // Fallback se necessário para garantir exatamente 3 artigos
  if (selectedRecommendations.length < 3) {
    for (const item of candidatePool) {
      if (selectedRecommendations.length >= 3) break;
      if (!selectedRecommendations.includes(item)) {
        selectedRecommendations.push(item);
      }
    }
  }

  if (selectedRecommendations.length === 0) return;

  // Monta os 3 cards
  const cardsHtml = selectedRecommendations
    .map((art) => {
      const linkFilename = art.link.split('/').pop();
      const articleUrl = linkFilename;
      const imageFilename = art.image.split('/').pop();
      const imageUrl = `../images/${imageFilename}`;

      return `
        <article class="continue-card">
          <a class="continue-card-image" href="${articleUrl}" title="Ler: ${art.title}">
            <img src="${imageUrl}" alt="${art.title}" loading="lazy" />
            <span class="continue-card-badge">${art.category.toUpperCase()}</span>
          </a>
          <div class="continue-card-body">
            <div class="continue-card-meta">
              <span>${art.readingTime}</span>
              <span>•</span>
              <span>${art.category}</span>
            </div>
            <h3 class="continue-card-title">
              <a href="${articleUrl}">${art.title}</a>
            </h3>
            <p class="continue-card-excerpt">${art.description}</p>
            <a class="continue-card-link" href="${articleUrl}">
              Ler artigo <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      `;
    })
    .join('');

  const section = document.createElement('section');
  section.className = 'continue-explorando-section';
  section.id = 'continue-explorando';
  section.setAttribute('aria-labelledby', 'continue-explorando-heading');

  section.innerHTML = `
    <div class="continue-explorando-header">
      <div class="continue-explorando-badge">
        <span class="badge-dot" aria-hidden="true"></span> RECOMENDADOS PARA VOCÊ
      </div>
      <h2 class="continue-explorando-title" id="continue-explorando-heading">
        🧭 Continue Explorando
      </h2>
      <p class="continue-explorando-desc">
        Mais curiosidades fascinantes selecionadas para você continuar descobrindo o extraordinário.
      </p>
    </div>
    <div class="continue-explorando-grid">
      ${cardsHtml}
    </div>
  `;

  // Insere logo acima do article-share-footer
  bodyContainer.insertBefore(section, shareFooter);
})();

// =========================================================
// ANIMAÇÃO DE REVEAL NOS CARDS (AO ENTRAR NO VIEWPORT)
// =========================================================
(function initCardRevealObserver() {
  // 1. Respeita preferência por movimento reduzido (acessibilidade)
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // 2. Garante degradação graciosa: sem IntersectionObserver, cards continuam normais
  if (!('IntersectionObserver' in window)) {
    return;
  }

  // 3. Seleciona os cards-alvo
  const cards = document.querySelectorAll(
    '.feature-card, .recent-card, .popular-card, .article-card, .news-feed-card, .news-featured-card, .continue-card'
  );
  if (!cards.length) return;

  const windowHeight = window.innerHeight || document.documentElement.clientHeight;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target); // Anima apenas UMA vez por card
      }
    });
  }, {
    rootMargin: '0px 0px -20px 0px',
    threshold: 0.05
  });

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    // Cards inicialmente visíveis no topo da página aparecem imediatamente sem atraso
    if (rect.top < windowHeight * 0.92 && rect.bottom > 0) {
      return;
    }
    // Cards abaixo da dobra recebem a classe de animação suave
    card.classList.add('card-reveal');
    observer.observe(card);
  });
})();

// =========================================================
// FUNCIONALIDADE OFICIAL DE COMPARTILHAMENTO (ARTIGOS E NOTÍCIAS)
// =========================================================
(function initShareButtons() {
  function getShareData() {
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    let url = canonicalLink ? canonicalLink.getAttribute('href') : '';

    if (!url || !url.startsWith('http')) {
      // Constrói a URL absoluta baseada no host oficial
      const path = window.location.pathname;
      url = 'https://curiosidadesincriveis.online' + (path.startsWith('/') ? path : '/' + path);
    }

    // Limpa fragmentos e parâmetros residuais
    url = url.split('#')[0].split('?')[0];

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const h1 = document.querySelector('h1');
    let rawTitle = ogTitle ? ogTitle.getAttribute('content') : (h1 ? h1.textContent : document.title);
    
    // Remove sufixos editoriais para deixar a mensagem limpa
    const cleanTitle = (rawTitle || 'Curiosidades Incríveis')
      .replace(/\s*[•—–-]\s*Notícias\s*[•—–-]\s*Curiosidades Incríveis.*/i, '')
      .replace(/\s*[•—–-]\s*Curiosidades Incríveis.*/i, '')
      .trim();

    const ogDesc = document.querySelector('meta[property="og:description"]') || document.querySelector('meta[name="description"]');
    const desc = ogDesc ? ogDesc.getAttribute('content') : '';

    return { url, title: cleanTitle, desc };
  }

  function fallbackCopyText(text, onSuccess, onError) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      ta.setAttribute('readonly', '');
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(ta);
      if (successful && onSuccess) onSuccess();
      else if (!successful && onError) onError();
    } catch (e) {
      if (onError) onError();
    }
  }

  function setupShareSection(section) {
    if (!section || section.dataset.shareInitialized === 'true') return;
    section.dataset.shareInitialized = 'true';

    const { url, title, desc } = getShareData();
    const btnWhatsApp = section.querySelector('.share-btn-whatsapp');
    const btnCopy = section.querySelector('.share-btn-copy');
    const btnNative = section.querySelector('.share-btn-native');
    const copyTextSpan = section.querySelector('.share-copy-text');
    const toast = section.querySelector('.share-feedback-toast');

    function notifyCopySuccess(customMsg) {
      if (btnCopy) {
        btnCopy.classList.add('is-copied');
        btnCopy.setAttribute('title', 'Link copiado!');
        if (copyTextSpan) copyTextSpan.textContent = 'Link copiado!';
      }
      if (toast) {
        toast.textContent = customMsg || 'Link copiado!';
        toast.classList.add('is-visible');
        toast.setAttribute('aria-hidden', 'false');
      }
      setTimeout(() => {
        if (btnCopy) {
          btnCopy.classList.remove('is-copied');
          btnCopy.setAttribute('title', 'Copiar link');
          if (copyTextSpan) copyTextSpan.textContent = 'Copiar link';
        }
        if (toast) {
          toast.classList.remove('is-visible');
          toast.setAttribute('aria-hidden', 'true');
        }
      }, 2500);
    }

    function notifyCopyError() {
      if (toast) {
        toast.textContent = 'Não foi possível copiar. Selecione a barra de endereços do navegador.';
        toast.classList.add('is-visible');
        toast.setAttribute('aria-hidden', 'false');
        setTimeout(() => {
          toast.classList.remove('is-visible');
          toast.setAttribute('aria-hidden', 'true');
        }, 4000);
      }
    }

    function doCopy(customMsg) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url)
          .then(() => notifyCopySuccess(customMsg))
          .catch(() => fallbackCopyText(url, () => notifyCopySuccess(customMsg), notifyCopyError));
      } else {
        fallbackCopyText(url, () => notifyCopySuccess(customMsg), notifyCopyError);
      }
    }

    // A. WhatsApp
    if (btnWhatsApp) {
      btnWhatsApp.addEventListener('click', (e) => {
        e.preventDefault();
        const textMsg = encodeURIComponent(`${title}\n\n${url}`);
        const waUrl = `https://api.whatsapp.com/send?text=${textMsg}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    // B. Copiar Link
    if (btnCopy) {
      btnCopy.addEventListener('click', (e) => {
        e.preventDefault();
        doCopy();
      });
    }

    // C. Compartilhar (Web Share API com fallback gracioso)
    if (btnNative) {
      btnNative.addEventListener('click', (e) => {
        e.preventDefault();
        if (navigator.share) {
          navigator.share({
            title: title,
            text: desc ? (desc.length > 130 ? desc.slice(0, 127) + '...' : desc) : title,
            url: url
          }).catch((err) => {
            // Cancelamento pelo usuário é normal; só aciona cópia se foi erro de suporte
            if (err && err.name !== 'AbortError') {
              doCopy('Link copiado!');
            }
          });
        } else {
          doCopy('Link copiado!');
        }
      });
    }
  }

  function createShareMarkup() {
    const section = document.createElement('section');
    section.className = 'share-page-section';
    section.setAttribute('aria-label', 'Compartilhar esta matéria');
    section.innerHTML = `
      <div class="share-buttons-group">
        <button class="share-btn share-btn-whatsapp" type="button" aria-label="Compartilhar no WhatsApp" title="Compartilhar no WhatsApp">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413Z"/>
          </svg>
        </button>
        <button class="share-btn share-btn-copy" type="button" aria-label="Copiar link da página" title="Copiar link">
          <svg class="share-icon-link" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <svg class="share-icon-check" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display: none;">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
        <button class="share-btn share-btn-native" type="button" aria-label="Mais opções de compartilhamento" title="Compartilhar">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
        </button>
      </div>
      <div class="share-feedback-toast" aria-live="polite" aria-hidden="true"></div>
    `;
    return section;
  }

  function init() {
    // 1. Inicializa seções existentes no DOM
    const existingSections = document.querySelectorAll('.share-page-section');
    if (existingSections.length > 0) {
      existingSections.forEach(setupShareSection);
      return;
    }

    // 2. Se não existir no HTML estático, injeta automaticamente em páginas de leitura
    const isArticleOrNews = document.querySelector('.article-page, .article-page-layout, .article-prose');
    if (!isArticleOrNews) return;

    // Alvo de inserção: antes das recomendações ou footer da matéria
    const insertionTarget = document.querySelector(
      '.article-share-footer, .continue-explorando-section, .article-recommendations, .article-footer'
    );

    const newSection = createShareMarkup();

    if (insertionTarget && insertionTarget.parentNode) {
      insertionTarget.parentNode.insertBefore(newSection, insertionTarget);
    } else {
      const container = document.querySelector('.article-body-container') || document.querySelector('.article-prose') || document.querySelector('article');
      if (container) {
        container.appendChild(newSection);
      }
    }

    setupShareSection(newSection);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


