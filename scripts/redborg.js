import { reconstruirTodosCompendios } from "./seed-compendios.js";

/* ==========================================================================
   RED BORG PT-BR — Script Principal do Módulo (+ Code Red: Uprising)
   ========================================================================== */

const REDBORG_NOMES = {
  russa: {
    label: "Origem Russa",
    nomes: [
      "Alexei", "Anastasia", "Boris", "Dmitri", "Ekaterina", "Fyodor",
      "Grigori", "Irina", "Ivan", "Katerina", "Leonid", "Lyudmila",
      "Mikhail", "Nadezhda", "Nikolai", "Olga", "Pavel", "Piotr",
      "Sergei", "Svetlana", "Tatiana", "Vadim", "Valentina", "Viktor",
      "Vladimir", "Yelena", "Yuri", "Zoya"
    ],
    sobrenomes: [
      "Volkov", "Morozov", "Kuznetsov", "Sokolov", "Popov", "Lebedev",
      "Kozlov", "Novikov", "Petrov", "Smirnov", "Orlov", "Vasiliev",
      "Zaitsev", "Pavlov", "Semyonov", "Golubev", "Vinogradov", "Bogdanov",
      "Vorobyov", "Fyodorov", "Mikhailov", "Belyayev", "Tarasov", "Belov"
    ],
    alcunhas: [
      "o Martelo de Petrogrado", "a Faísca do Volga", "o Quebra-Trilhos",
      "a Sombra dos Urais", "o Ferro-Velho", "a Voz da Comuna",
      "o Desviador", "a Nevasca Vermelha", "o Incendiário", "a Sentinela"
    ]
  },
  italiana: {
    label: "Origem Italiana",
    nomes: [
      "Alessio", "Antonella", "Antonio", "Bianca", "Carlo", "Chiara",
      "Dante", "Elena", "Enzo", "Fabio", "Federica", "Filippo",
      "Francesca", "Giacomo", "Giulia", "Giuseppe", "Lorenzo", "Lucia",
      "Marco", "Matteo", "Nadia", "Niccolò", "Paola", "Pietro",
      "Raffaele", "Rosa", "Salvatore", "Silvia", "Umberto", "Valeria"
    ],
    sobrenomes: [
      "Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano",
      "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Gallo",
      "Conti", "De Luca", "Mancini", "Costa", "Giordano", "Rizzo",
      "Lombardi", "Moretti", "Barbieri", "Fontana", "Santoro", "Mariani"
    ],
    alcunhas: [
      "o Subversivo de Turim", "a Barricada", "o Tipógrafo",
      "a Centelha Rubra", "o Sem-Patrão", "a Agitadora",
      "o Ferroviário", "a Clandestina", "o Panfletário", "a Fúria"
    ]
  },
  francesa: {
    label: "Origem Francesa",
    nomes: [
      "Adrien", "Amélie", "Antoine", "Camille", "Céline", "Charles",
      "Claire", "Claude", "Colette", "Damien", "Édouard", "Élodie",
      "Émile", "Étienne", "François", "Gabriel", "Geneviève", "Henri",
      "Jean-Luc", "Jeanne", "Jules", "Laurent", "Louis", "Louise",
      "Lucie", "Marcel", "Marguerite", "Mathieu", "Pierre", "Simone"
    ],
    sobrenomes: [
      "Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard",
      "Petit", "Durand", "Leroy", "Moreau", "Simon", "Laurent",
      "Lefebvre", "Michel", "Garcia", "David", "Bertrand", "Roux",
      "Vincent", "Fournier", "Morel", "Girard", "André", "Mercier"
    ],
    alcunhas: [
      "o Communard", "a Guilhotina", "o Pavê de Paris",
      "a Insurgente", "o Sabotador", "a Voz da Bastilha",
      "o Sem-Culote", "a Fumaça", "o Barricadeiro", "a Centelha"
    ]
  },
  brasileira: {
    label: "Origem Brasileira (Comum)",
    nomes: [
      "Adriano", "Aline", "André", "Antônio", "Beatriz", "Bruno",
      "Camila", "Carlos", "Cláudia", "Daniel", "Diego", "Edson",
      "Eduardo", "Fernanda", "Francisco", "Gabriel", "Helena", "João",
      "José", "Juliana", "Leandro", "Lucas", "Luciana", "Luiz",
      "Marcelo", "Márcia", "Marcos", "Mariana", "Paulo", "Pedro",
      "Rafael", "Renata", "Ricardo", "Rodrigo", "Sandra", "Sérgio",
      "Simone", "Tatiane", "Tiago", "Vanessa"
    ],
    sobrenomes: [
      "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira",
      "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro",
      "Martins", "Carvalho", "Almeida", "Lopes", "Soares", "Fernandes",
      "Vieira", "Barbosa", "Rocha", "Dias", "Nascimento", "Andrade",
      "Moreira", "Nunes", "Marques", "Machado", "Mendes", "Freitas"
    ],
    alcunhas: [
      "o Quebra-Catraca", "a Faísca", "o Sindicalista", "a Clandestina",
      "o Rádio-Pirata", "a Estivadora", "o Metalúrgico", "a Panfleteira",
      "o Sem-Terra", "a Sentinela", "o Ferrugem", "a Pólvora"
    ]
  }
};

// ==========================================================================
// CATÁLOGO OFICIAL DAS 6 EVOLUÇÕES POR CLASSE (RED BORG PT-BR)
// ==========================================================================

const REDBORG_EVOLUCOES_CLASSES = {
  "soldado": [
    { numero: 1, titulo: "Salva Mortal", descricao: "Ignore penalidades para o primeiro alvo adicional em que você atirar durante uma rajada." },
    { numero: 2, titulo: "Guerra o Tempo Todo", descricao: "+2 nas rolagens para dirigir qualquer veículo; você também é capaz de dirigir tanques e pilotar aviões sem penalidade." },
    { numero: 3, titulo: "Olho de Águia", descricao: "+1 no Dano; você causa Acerto Crítico em 18-20." },
    { numero: 4, titulo: "Fogo Coordenado", descricao: "Se você e um aliado decidirem atirar no mesmo alvo na mesma rodada, tanto você quanto o aliado ignoram todas as penalidades de cobertura." },
    { numero: 5, titulo: "Recarga Rápida", descricao: "Você pode usar sua ação de movimento para recarregar uma arma." },
    { numero: 6, titulo: "Investida", descricao: "Se você realizar uma única ação em uma rodada e essa ação for investir contra um inimigo com uma baioneta, uma lança ou uma espada (o Soviete Supremo pode determinar se você também pode investir com outras armas), você causa D6 de dano extra." }
  ],
  "stakhanovista": [
    { numero: 1, titulo: "Músculos de Aço", descricao: "Você causa D6 de dano ao lutar desarmado." },
    { numero: 2, titulo: "Fúria do Trabalhador", descricao: "Uma vez por dia, você pode liberar toda a sua raiva reprimida, ganhando +3 nas rolagens de ataque, mas -2 nas rolagens de defesa, até o fim do combate." },
    { numero: 3, titulo: "Força Proletária", descricao: "Para todos os testes de força (mas não ataques corpo a corpo), role duas vezes e escolha o maior resultado." },
    { numero: 4, titulo: "Terror da Burguesia", descricao: "Quando tentar intimidar um inimigo, adicione sua FORÇA à rolagem em vez da sua presença." },
    { numero: 5, titulo: "A Todo Custo", descricao: "Você ganha permanentemente todos os bônus, e nenhuma das penalidades, de usar armadura de Categoria 2 (mesmo se não estiver usando nenhuma). Esta característica não se aplica quando você usa armadura." },
    { numero: 6, titulo: "Levante", descricao: "Se estiver envolvido em combate corpo a corpo contra dois inimigos, você pode optar por fazer um único ataque com GD 14 para atingir ambos. Se houver mais de dois inimigos em combate corpo a corpo, você ainda precisa escolher apenas dois inimigos para atingir." }
  ],
  "medico": [
    { numero: 1, titulo: "Cirurgia", descricao: "Primeiros socorros restauram D6 pontos de vida em vez de D4." },
    { numero: 2, titulo: "Tentativa Desesperada", descricao: "Se um aliado sofrer uma ferida permanente, você pode tentar uma única salvaguarda de AGILIDADE GD14; se for bem-sucedido, a ferida é evitada." },
    { numero: 3, titulo: "Química", descricao: "A habilidade de fazer venenos: com instrumentos adequados e um teste de AGILIDADE GD12 você pode fazer D4 doses de veneno ou sonífero. Uma nota sobre venenos: é absolutamente impossível classificar todos os venenos existentes. Em termos gerais, eles podem ir de um veneno de assassino que causa D4 de dano no início de cada rodada a coisas mais letais; o Soviete Supremo pode inventar venenos com efeitos mais específicos." },
    { numero: 4, titulo: "Faça-os Sangrarem", descricao: "Você conhece muito bem a anatomia e pode atingir as pessoas onde dói; você causa 2 de dano extra ao empunhar armas cortantes." },
    { numero: 5, titulo: "Fisioterapia", descricao: "Se um aliado sofrer dano por queda, impacto ou acidente (mas não por armas de fogo ou armas cortantes), você pode tentar recuperá-lo com um teste de AGILIDADE GD10. Em caso de sucesso você restaura 2 pontos de vida para o aliado." },
    { numero: 6, titulo: "Nutricionista", descricao: "Você e seu aliado recuperam D6 pontos de vida quando você descansa em vez de D4. Além disso, após uma noite de descanso, se você rolar para recuperar pontos de vida e obtiver 1 ou 2, você pode rolar novamente o dado, mas terá que ficar com o segundo resultado." }
  ],
  "cosmonauta": [
    { numero: 1, titulo: "Treinamento Avançado", descricao: "+2 nos testes de agilidade para ações físicas como nadar, pular, saltar de paraquedas e assim por diante, mesmo em ambientes de gravidade zero." },
    { numero: 2, titulo: "Ás", descricao: "Quando você tiver que fazer uma rolagem de defesa e estiver em um veículo, role 2 vezes e fique com o maior resultado." },
    { numero: 3, titulo: "Favorito da Multidão", descricao: "Uma vez por sessão você pode dar a um personagem não-jogador uma ordem para completar uma tarefa (não-suicida). Ele deve tentar executá-la da melhor forma possível, com base em seus atributos. O Soviete Supremo tem a palavra final sobre se o PNJ pode ser imune ao comando." },
    { numero: 4, titulo: "Reparos de Emergência", descricao: "Com um teste de AGILIDADE GD10 você pode ligar qualquer veículo previamente inativo, independentemente de quão danificado ou destruído estivesse antes; você sempre encontra uma maneira de fazer o veículo funcionar. Esta característica também permite que você ligue veículos sem ter as chaves de ignição." },
    { numero: 5, titulo: "Veículo Único", descricao: "Você é particularmente apegado à sua máquina voadora, que é basicamente uma extensão do seu corpo. Sua máquina voadora favorita (que pode ser desde um biplano até uma nave espacial) recebe D4 a menos de dano de ataques inimigos. Esta característica não pode ser transferida para outros veículos, mesmo se o seu Veículo Único for destruído." },
    { numero: 6, titulo: "Morte Vinda do Céu", descricao: "O dano que você causa com fuzis e submetralhadoras agora é D10." }
  ],
  "artista": [
    { numero: 1, titulo: "¡No Pasarán! (Canto)", descricao: "Se um personagem for reduzido a zero pontos de vida, você pode cantar este canto em até duas rodadas para mantê-lo suspenso entre a vida e a morte por D6 rodadas, durante as quais ele pode ser salvo. Ao final do efeito, se o PV dele for 0 ou mais, o personagem é salvo; caso contrário, ele morre." },
    { numero: 2, titulo: "Liberdade! (Canto)", descricao: "Você pode tentar distrair um inimigo com um teste de PRESENÇA GD12; se for bem-sucedido, o alvo falhará automaticamente em seu próximo ataque." },
    { numero: 3, titulo: "Bandeira Vermelha (Canto)", descricao: "Incentive seus aliados a se sacrificarem pela pátria, ignorando toda a dor. Enquanto estiver cantando este canto, a categoria de armadura de D3 aliados melhora em um, mas sem penalidades. Você escolhe os aliados aos quais isso se aplica." },
    { numero: 4, titulo: "Brilha Uma Estrela (Canto)", descricao: "Quando você e seus aliados realizam uma ação que exige esforço ou concentração particular (como uma longa marcha ou empurrar um veículo para fora de um lamaçal), você pode tentar motivá-los com este canto, que dá +3 para a rolagem dessa ação." },
    { numero: 5, titulo: "Pueblo Unido (Canto)", descricao: "No início de uma sessão, role 2D20 e anote ambos os resultados, ou some-os e anote-os. A qualquer momento você pode substituir o resultado de uma rolagem de D20 feita por você ou por seus aliados pelo resultado que você anotou, e então os modificadores normais são aplicados. Cada resultado só pode ser usado uma vez, mas os resultados não utilizados não são perdidos ao final da sessão. Usar Pueblo Unido não conta como uma ação." },
    { numero: 6, titulo: "A Internacional (Canto)", descricao: "Um hino para tempos de paz, você pode usá-lo junto com suas habilidades como cantor romântico e status de artista famoso. Quando você interage com um alvo não hostil e precisa rolar um teste de presença, você pode rolar dois dados e escolher o maior resultado." }
  ],
  "anarquista": [
    { numero: 1, titulo: "Reflexos Urbanos", descricao: "Você foi atingido por um cassetete tantas vezes que sabe instintivamente como desviar de golpes; você ganha +2 nas rolagens de defesa." },
    { numero: 2, titulo: "Anarquia", descricao: "Você é tão contra as regras que odeia até as deste jogo. Uma vez por sessão, você pode alterar uma das regras do jogo a seu favor." },
    { numero: 3, titulo: "Explosão Controlada", descricao: "De 0 a -4 PV você está quebrado; você morre apenas com -5." },
    { numero: 4, titulo: "É Apenas um Arranhão", descricao: "Quando você estiver quebrado, role na tabela especial do Anarquista em vez da normal (D10): 1-3 desmaia por D4 rodadas, acorda com D4 PV; 4 perde um dedo da mão esquerda (se não tiver nenhum, perde um braço), inativo por D4 rodadas, depois recupera a consciência com D4 PV; 5 perde um dedo da mão direita (se não tiver nenhum, perde um braço), mesmo efeito; 6 perde um dedo do pé esquerdo (se não tiver nenhum, perde a perna), mesmo efeito; 7 perde um dedo do pé direito (se não tiver nenhum, perde a perna), mesmo efeito; 8 ferimento permanente: role um D6 (1-5 perde um membro, 6 perde um olho), inativo por D4 rodadas, volta com D4 PV; 9 hemorragia: morte em D2 horas se não tratado, todos os testes são GD16 na primeira hora e GD18 na segunda; 10 morte imediata." },
    { numero: 5, titulo: "Atire a Primeira Pedra", descricao: "Os objetos que você joga contra inimigos causam 2 de dano adicional, de pedras a lanças." },
    { numero: 6, titulo: "Explosão Amplificada", descricao: "Você é capaz de criar explosivos ainda mais devastadores. Se a rolagem para fazer explosivos for bem-sucedida com um resultado de 12 ou mais, os explosivos causam D8 de dano; se o resultado for 14 ou mais, o dano aumenta para D10." }
  ],
  "sufragista": [
    { numero: 1, titulo: "Arrombadora", descricao: "Escondido em seu cabelo está um pequeno grampo que você pode usar como uma gazua; quando você usa uma gazua real, os testes de arrombamento são GD8." },
    { numero: 2, titulo: "Artes Marciais", descricao: "Durante o combate, você pode tentar imobilizar ou desarmar um inimigo com um teste de agilidade GD12." },
    { numero: 3, titulo: "Infiltração", descricao: "Com um teste de presença GD12 e a ajuda de disfarce e maquiagem, você pode assumir a identidade de outra pessoa. Com um resultado de 10 ou 11, você falha em assumir a identidade de uma pessoa específica, mas pode passar por alguém em uma categoria genérica (por exemplo, estudante, garçonete, policial)." },
    { numero: 4, titulo: "Traição", descricao: "Com uma ação repentina e um teste de agilidade GD10, você pode desarmar um alvo não hostil e usar a arma dele para atacá-lo. Isso provavelmente o tornará hostil." },
    { numero: 5, titulo: "Bruxa da Noite", descricao: "Você ganha +2 em testes de agilidade para passar despercebida." },
    { numero: 6, titulo: "Garota de Ferro", descricao: "Uma vez por sessão, você pode optar por ignorar o dano sofrido de um único ataque." }
  ],
  "propagandista": [
    { numero: 1, titulo: "Orador Mestre", descricao: "Ganhe +2 de PRESENÇA para todos os testes de persuasão e atuação." },
    { numero: 2, titulo: "Agitador", descricao: "Você está sempre pronto para inflamar as massas. Ganhe 1 de DETERMINAÇÃO no início de cada sessão." },
    { numero: 3, titulo: "Presença Inspiradora", descricao: "Aliados ao alcance da voz ganham um pequeno bônus de moral, recebendo +1 para testes relevantes." },
    { numero: 4, titulo: "Revisionista Histórico", descricao: "Uma vez por sessão, ressignifique um evento negativo em uma narrativa positiva. Transforme um teste FALHO, seu ou de outro jogador, em um SUCESSO (não se aplica a falhas críticas)." },
    { numero: 5, titulo: "Códigos Secretos", descricao: "Você desenvolveu um sistema com mensagens codificadas para comunicações seguras. Você pode se comunicar com seus aliados em segredo sem emitir sons." },
    { numero: 6, titulo: "Ícone da Revolução", descricao: "Você é um símbolo da revolução, com reconhecimento e apoio. Quando você CONVOCAR A REBELIÃO, reforços chegam em aproximadamente 4D10 minutos." }
  ],
  "burocrata": [
    { numero: 1, titulo: "Expert Burocrático", descricao: "Ganhe +2 em quaisquer testes envolvendo papelada, leis, regulamentos ou procedimentos gerais." },
    { numero: 2, titulo: "Alocação de Recursos", descricao: "Você pode solicitar ou confiscar recursos para a causa. Uma vez por sessão, quando apropriado, role 3 vezes em qualquer tabela de equipamentos e fique com 2 dos itens de sua escolha." },
    { numero: 3, titulo: "Presença Intimidadora", descricao: "Sua presença imponente causa medo nos outros. Ao fazer testes de PRESENÇA para intimidar alguém, role duas vezes e use o resultado mais alto." },
    { numero: 4, titulo: "Eficiência Implacável", descricao: "Você pode agilizar qualquer processo com seu planejamento e habilidades administrativas, reduzindo seu tempo pela metade." },
    { numero: 5, titulo: "Gerente de Crises", descricao: "Uma vez por sessão, role novamente um teste que falhou relacionado a um evento crucial ou controle de danos." },
    { numero: 6, titulo: "Treinamento de Espionagem", descricao: "Você treinou em operações secretas e espionagem. Ganhe +2 para rolagens de furtividade e disfarce." }
  ],
  "hacktivista": [
    { numero: 1, titulo: "<C0D3 CR4CK3R/>", descricao: "Ganhe +2 em todos os testes envolvendo quebrar criptografia e decodificar mensagens e comunicações." },
    { numero: 2, titulo: "<Digital Ghost/>", descricao: "Uma vez por sessão, com um teste de Hackear, PRESENÇA GD8, você pode apagar todo o rastro digital do seu grupo." },
    { numero: 3, titulo: "<G1T G00D N00B/>", descricao: "133t Skillzorz! Role duas vezes na tabela de Hacks para obter 2 novos Hacks. (Você pode pegar isso várias vezes.)" },
    { numero: 4, titulo: "<ENGENHEIRO SOCIAL/>", descricao: "Role duas vezes e escolha o resultado mais alto em testes de persuasão e engano ao lidar com indivíduos online ou pelo telefone." },
    { numero: 5, titulo: "<DETONADOR DE FIREWALL/>", descricao: "Firewalls? Mais parecem portas abertas para você. GD -2 em todos os testes de Invasão." },
    { numero: 6, titulo: "<GUERREIRO DA INFORMAÇÃO/>", descricao: "Crie e distribua fake news ou deepfakes para manipular a opinião pública ou confundir seus opressores. (A critério do Soviete Supremo.)" }
  ],
  "capitao": [
    { numero: 1, titulo: "Avante, Camaradas", descricao: "Quando estiver diante de uma multidão, um teste de PRESENÇA com GD10 permite recrutar um ajudante (4 PV, Moral 6, arma improvisada) que seguirá você por toda a missão (máximo 1 por vez)." },
    { numero: 2, titulo: "Ouçam Minha Voz", descricao: "Durante o combate, você pode usar uma ação para soltar um grito de guerra que intimida seus inimigos. Até o próximo turno, seu grupo tem um bônus de +1 nos testes de DEFESA, pois seus inimigos ficam assustados e hesitam em golpear você." },
    { numero: 3, titulo: "Testemunhem a Fúria", descricao: "Seu olhar pode paralisar alguém que ainda não esteja abertamente em conflito com você: a pessoa não conseguirá desviar o olhar pelo tempo que você quiser. Um ataque encerra o efeito." },
    { numero: 4, titulo: "Histórias de Guerra", descricao: "Se passar algum tempo com sua equipe e elevar o moral deles, você pode rolar um D4 e anotar o resultado. Qualquer pessoa do seu grupo (exceto você) pode usar esse resultado como bônus para esquivar de um ataque." },
    { numero: 5, titulo: "Você é Meu Aliado", descricao: "Se passar no teste de PRESENÇA \"A Voz do Dono\" por 2 ou mais, você pode fazer o alvo da habilidade lutar por você em vez de fugir. Ao final do encontro, ele será tomado de vergonha e ressentimento e fugirá na primeira oportunidade." },
    { numero: 6, titulo: "Arme-se e Lute!", descricao: "Se você for capitão de uma TROPA, ela será mais eficiente em batalha. Eles ganham +1 no dano causado e -1 no dano recebido." }
  ],
  "homem dos caes": [
    { numero: 1, titulo: "Preciso de Ajuda!", descricao: "Você pode pedir ajuda ao seu companheiro em combate. Em vez de realizar sua própria ação, ele concede +1 nas rolagens de Ataque e Defesa, além de reduzir o dano que você recebe em 1, até voltar a lutar autonomamente." },
    { numero: 2, titulo: "Procurar e Achar", descricao: "Você pode rolar 1D4 em uma das 4 tabelas: Armas, Ferramentas, Sobrevivência e Itens de Luxo. Seu companheiro retornará após uma breve exploração carregando o item que você rolou na tabela." },
    { numero: 3, titulo: "Um Amigo Maior", descricao: "Você pode adicionar o seguinte à lista de animais que pode ter como companheiro: URSO LINDO (14 PV, Moral 7, Garras 1D6+2, ataca duas vezes por turno)." },
    { numero: 4, titulo: "Qual Caminho?", descricao: "Você pode pedir ao seu companheiro para encontrar uma rota que o leve ao ar livre de onde quer que você esteja, ou pode pedir para encontrar uma pessoa que você já conheceu antes. Se a distância para qualquer um dos dois for inferior a 1 km, seu companheiro o levará até lá." },
    { numero: 5, titulo: "Acredite em Mim", descricao: "A menos que você seja ativamente agressivo com eles, nunca será atacado por um animal selvagem e você será sempre o último alvo de qualquer criatura bestial ou desumana." },
    { numero: 6, titulo: "Vou Te Morder", descricao: "Você aprendeu a lutar como seu companheiro, fazendo de cada parte de você uma arma. Se estiver desarmado, pode atacar DUAS VEZES por turno, causando 1D4 de dano." }
  ],
  "espectro": [
    { numero: 1, titulo: "Sempre Pronto", descricao: "Você pode realizar duas ações no primeiro turno de combate." },
    { numero: 2, titulo: "Rachacrânio", descricao: "Se você acertar com sucesso o inimigo com a habilidade \"Desaparecer de Vista\", o dano é aumentado em 1D6." },
    { numero: 3, titulo: "Como um Vento de Tempestade", descricao: "Se ninguém estiver prestando atenção em você, você pode ficar invisível ao passar em um teste de AGILIDADE GD12. Você não será notado até fazer algo que o torne visível. Funciona apenas em pessoas que estão presentes quando você faz o teste de Agilidade." },
    { numero: 4, titulo: "Sem Fronteiras", descricao: "Você é habilidoso na arte de movimentação e escalada. Você tem +4 em rolagens referentes a correr e escalar. Durante o combate, você pode se mover até 18 m (60 pés)." },
    { numero: 5, titulo: "A Mão Vermelha", descricao: "Você sabe como golpear além da armadura. Ignore 1 nível de armadura em todos os alvos. Se isso levar o valor da armadura a 0, adicione 1 de dano." },
    { numero: 6, titulo: "Não Dá Para Parar Uma Ideia", descricao: "Se você estiver amarrado, algemado ou bloqueado de qualquer forma, você pode se libertar com uma única ação. Você também pode passar por espaços muito apertados, como vigias ou dutos de ventilação." }
  ],
};


function escapeHtmlRB(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function sortearItem(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function gerarNomeRevolucionario(origem = "aleatoria") {
  const chaves = Object.keys(REDBORG_NOMES);
  const chaveEscolhida = origem === "aleatoria" ? sortearItem(chaves) : origem;
  const grupo = REDBORG_NOMES[chaveEscolhida] || REDBORG_NOMES.brasileira;

  const nome = sortearItem(grupo.nomes);
  const sobrenome = sortearItem(grupo.sobrenomes);
  const alcunha = sortearItem(grupo.alcunhas);

  return {
    origemLabel: grupo.label,
    nomeCompleto: `${nome} ${sobrenome}`,
    comAlcunha: `${nome} "${alcunha}" ${sobrenome}`
  };
}

// ==========================================================================
// EXTRAÇÃO E APLICAÇÃO DAS 6 EVOLUÇÕES DA CLASSE
// ==========================================================================

function extrairOpcoesEvolucaoClasse(actor) {
  const itemClasse = actor.items.find(i => i.type === "class");
  if (!itemClasse) return { itemClasse: null, opcoes: [] };

  const nomeNorm = itemClasse.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // 1. Verifica primeiro no catálogo oficial embutido (Soldado, Médico, Sufragista, etc.)
  const chaveCatalogo = Object.keys(REDBORG_EVOLUCOES_CLASSES).find(k => nomeNorm.includes(k));
  if (chaveCatalogo) {
    const lista = REDBORG_EVOLUCOES_CLASSES[chaveCatalogo];
    return {
      itemClasse,
      opcoes: lista.map(ev => ({
        numero: ev.numero,
        textoCompleto: `${ev.titulo}: ${ev.descricao}`,
        html: `<strong>${escapeHtmlRB(ev.titulo)}:</strong> ${escapeHtmlRB(ev.descricao)}`
      }))
    };
  }

  // 2. Fallback dinâmico: extrai da descrição do item da classe (para classes novas/customizadas)
  const descHtml = itemClasse.system?.description || "";
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = descHtml;

  let opcoes = [];

  const listas = Array.from(tempDiv.querySelectorAll("ol, ul"));
  const lista6 = listas.reverse().find(l => l.querySelectorAll("li").length >= 6);

  if (lista6) {
    opcoes = Array.from(lista6.querySelectorAll("li")).slice(0, 6).map((li, idx) => ({
      numero: idx + 1,
      textoCompleto: li.textContent.trim(),
      html: li.innerHTML.trim()
    }));
  } else {
    const blocos = Array.from(tempDiv.querySelectorAll("p, div, tr, li"));
    for (let n = 1; n <= 6; n++) {
      const encontrado = blocos.find(el => new RegExp(`^\\s*${n}[\\.\\)\\-:]\\s+`).test(el.textContent));
      if (encontrado) {
        const limpo = encontrado.textContent.trim().replace(new RegExp(`^${n}[\\.\\)\\-:]\\s+`), "");
        opcoes.push({
          numero: n,
          textoCompleto: limpo,
          html: encontrado.innerHTML.trim()
        });
      }
    }
  }

  return { itemClasse, opcoes };
}

async function aplicarEvolucaoClasse(actor, itemClasse, opcaoEscolhida, viaDado = false) {
  const tituloLimpo = opcaoEscolhida.textoCompleto.split(":")[0].trim();

  await actor.createEmbeddedDocuments("Item", [{
    name: `Evolução: ${tituloLimpo}`,
    type: "feat",
    img: itemClasse?.img || "icons/sundries/flags/banner-red.webp",
    system: {
      description: `<p>${opcaoEscolhida.html}</p>`
    }
  }]);

  await ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor }),
    content: `
      <div class="roll-card">
        <div class="card-title">EVOLUÇÃO DE CLASSE — ${(itemClasse?.name || "REVOLUCIONÁRIO").toUpperCase()}</div>
        <div class="dr-modifier" style="font-size: 13px;">
          ${viaDado ? `Sorteado no 1d6: <strong>${opcaoEscolhida.numero}</strong>` : `Escolhido pelo Camarada (#${opcaoEscolhida.numero})`}
        </div>
        <div class="roll-row" style="font-size: 15px; padding: 8px; text-align: left;">
          ${opcaoEscolhida.html}
        </div>
      </div>
    `
  });
}

// ==========================================================================
// BOTÕES NA BARRA DE ATORES & PROTEÇÃO DE CRIAÇÃO DE PERSONAGEM
// ==========================================================================

function atualizarBotoesDiretorioAtores(rootElement) {
  const container = rootElement instanceof HTMLElement ? rootElement : rootElement?.[0] || document.getElementById("actors");
  if (!container) return;

  const botoes = Array.from(container.querySelectorAll("button"));
  const btnScum = botoes.find(
    b => b.classList.contains("create-scvm") || b.textContent.toLowerCase().includes("create scvm") || b.textContent.toLowerCase().includes("create scum")
  );

  if (!btnScum) return;

  if (!btnScum.dataset.rbRenamed) {
    btnScum.innerHTML = '<i class="fas fa-bolt"></i> Rápido';
    btnScum.title = "Gerador Automático Instantâneo";
    btnScum.dataset.rbRenamed = "true";
  }

  if (container.querySelector(".rb-assistente-dir-btn")) return;

  const parent = btnScum.parentElement;
  if (parent) {
    parent.style.display = "flex";
    parent.style.flexWrap = "wrap";
    parent.style.gap = "4px";
    parent.style.width = "100%";
  }

  // Linha 1 (100%): Assistente
  const btnAssistente = document.createElement("button");
  btnAssistente.type = "button";
  btnAssistente.className = "rb-assistente-dir-btn";
  btnAssistente.title = "Criar Revolucionário Passo a Passo";
  btnAssistente.style.flex = "1 1 100%";
  btnAssistente.style.width = "100%";
  btnAssistente.innerHTML = '<i class="fas fa-fist-raised"></i> Assistente de Criação';
  btnAssistente.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    game.redborg?.abrirAssistenteCriacao();
  });

  // Linha 2 (50% / 50%): Rápido e Nome
  btnScum.style.flex = "1 1 calc(50% - 2px)";
  btnScum.style.minWidth = "0";

  const btnNome = document.createElement("button");
  btnNome.type = "button";
  btnNome.className = "rb-gerar-nome-dir-btn";
  btnNome.title = "Sortear Nome Revolucionário";
  btnNome.style.flex = "1 1 calc(50% - 2px)";
  btnNome.style.minWidth = "0";
  btnNome.innerHTML = '<i class="fas fa-id-card"></i> Nome';
  btnNome.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    game.redborg?.abrirGeradorNomes();
  });

  btnScum.insertAdjacentElement("beforebegin", btnAssistente);
  btnScum.insertAdjacentElement("afterend", btnNome);
}

Hooks.on("renderActorDirectory", (app, html) => {
  atualizarBotoesDiretorioAtores(html);
  setTimeout(() => atualizarBotoesDiretorioAtores(html), 50);
  setTimeout(() => atualizarBotoesDiretorioAtores(html), 250);
});

Hooks.on("preCreateActor", (actor, data) => {
  if (actor.type !== "character") return;
  const nomeAtual = data.name || "";
  if (!nomeAtual || nomeAtual.length > 38 || nomeAtual.toLowerCase().includes("new ") || nomeAtual.toLowerCase().includes("novo")) {
    const sorteado = gerarNomeRevolucionario("aleatoria");
    const updateData = {
      name: sorteado.comAlcunha,
      "prototypeToken.name": sorteado.comAlcunha
    };
    if (!data.img || data.img.includes(" ") || data.img.length > 120) {
      updateData.img = "icons/svg/mystery-man.svg";
    }
    actor.updateSource(updateData);
  }
});

// ==========================================================================
// TRADUÇÃO DE DIÁLOGOS & DROPDOWN DEFINITIVO NO SCVM FACTORY (RÁPIDO)
// ==========================================================================

function transformarScvmFactoryEmDropdown(factoryEl, app = null) {
  if (!factoryEl || factoryEl.dataset.rbDropdownReady) return;
  if (!factoryEl.textContent.includes("Escolher entre as Classes")) return;

  const checkboxes = Array.from(factoryEl.querySelectorAll('input[type="checkbox"]'));
  if (checkboxes.length === 0) return;

  factoryEl.dataset.rbDropdownReady = "true";
  factoryEl.classList.add("rb-recrutamento-dialog");

  const apelidosCurtos = {
    "sufragista da revolucao": "Sufragista",
    "burocrata do partido": "Burocrata",
    "artista de mente aberta": "Artista",
    "sem classe (povo comum)": "Sem Classe (Povo Comum)"
  };

  const itensClasses = [];
  const nomesVistos = new Set();

  checkboxes.forEach((cb, idx) => {
    let nomeOriginal = "";
    const labelFor = cb.id ? factoryEl.querySelector(`label[for="${cb.id}"]`) : null;
    if (labelFor) {
      nomeOriginal = labelFor.textContent.trim();
    } else if (cb.nextElementSibling) {
      nomeOriginal = cb.nextElementSibling.textContent.trim();
    } else if (cb.parentElement) {
      nomeOriginal = cb.parentElement.textContent.trim();
    }

    if (!nomeOriginal) return;

    const chaveNorm = nomeOriginal
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    if (nomesVistos.has(chaveNorm)) {
      const existente = itensClasses.find(i => i.chaveNorm === chaveNorm);
      if (existente) existente.cbs.push(cb);
      return;
    }

    nomesVistos.add(chaveNorm);
    const nomeExibicao = apelidosCurtos[chaveNorm] || nomeOriginal;
    itensClasses.push({ cbs: [cb], nomeExibicao, chaveNorm, idx });
  });

  const contentArea = factoryEl.querySelector(".dialog-content") || factoryEl.querySelector(".window-content") || factoryEl;

  Array.from(contentArea.children).forEach(child => {
    const txt = child.textContent || "";
    if (txt.includes("Escolher entre as Classes")) return;
    if (child.classList.contains("dialog-buttons")) return;
    child.style.display = "none";
  });

  const dropdownBox = document.createElement("div");
  dropdownBox.className = "rb-factory-dropdown-wrap";
  dropdownBox.innerHTML = `
    <label for="rb-factory-class-select" style="display:block; font-weight:bold; margin-bottom:6px; font-size:15px;">
      Classe do Revolucionário:
    </label>
    <select id="rb-factory-class-select" style="width:100%; height:36px; padding:4px 8px;">
      <option value="all" selected>🎲 Aleatória (Qualquer Classe)</option>
      ${itensClasses.map(item => `<option value="${item.idx}">${item.nomeExibicao}</option>`).join("")}
    </select>
  `;

  const tituloH2 = Array.from(contentArea.querySelectorAll("h1, h2, h3")).find(h => h.textContent.includes("Escolher entre as Classes"));
  if (tituloH2 && tituloH2.parentNode) {
    tituloH2.insertAdjacentElement("afterend", dropdownBox);
  } else {
    contentArea.prepend(dropdownBox);
  }

  const selectEl = dropdownBox.querySelector("#rb-factory-class-select");
  const sincronizarCheckboxes = () => {
    const val = selectEl.value;
    itensClasses.forEach(item => {
      const deveMarcar = val === "all" || String(item.idx) === val;
      item.cbs.forEach(cb => {
        if (cb.checked !== deveMarcar) {
          cb.checked = deveMarcar;
          cb.dispatchEvent(new Event("change", { bubbles: true }));
        }
      });
    });
  };

  selectEl.addEventListener("change", sincronizarCheckboxes);
  sincronizarCheckboxes();

  if (app && typeof app.setPosition === "function") {
    app.setPosition({ height: "auto" });
  }
}

Hooks.on("renderDialog", (app, html) => {
  const el = html instanceof HTMLElement ? html : html?.[0];
  if (!el) return;

  const contentEl = el.querySelector(".dialog-content");
  if (contentEl && contentEl.textContent.includes("The game master decides when a character should be improved")) {
    contentEl.innerHTML = `
      <p style="font-size: 15px; line-height: 1.4;">
        O <strong>Soviete Supremo (Mestre)</strong> decide quando um revolucionário deve evoluir.
      </p>
      <p style="font-size: 14px; opacity: 0.9;">
        Isso geralmente ocorre após concluir uma missão, derrotar forças poderosas do regime ou conquistar recursos vitais para a causa.
      </p>
    `;
  }

  const janela = el.closest(".window-app") || el;
  if (janela.textContent.includes("Escolher entre as Classes")) {
    transformarScvmFactoryEmDropdown(janela, app);
  }
});

const rbFactoryObserver = new MutationObserver(() => {
  const janelas = Array.from(document.querySelectorAll(".window-app"));
  const alvo = janelas.find(w => !w.dataset.rbDropdownReady && w.textContent.includes("Escolher entre as Classes"));
  if (alvo) {
    transformarScvmFactoryEmDropdown(alvo);
  }
});

rbFactoryObserver.observe(document.body, { childList: true, subtree: true });

// ==========================================================================
// EVOLUÇÃO NO CHAT & BLOQUEIO DEFINITIVO DE PERGAMINHOS NOS ESCOMBROS
// ==========================================================================

let rbEvolucaoEmAndamento = false;

Hooks.on("preCreateItem", (item) => {
  if (!rbEvolucaoEmAndamento) return;
  const sourceId = item._stats?.compendiumSource || item.flags?.core?.sourceId || "";
  if (
    item.type === "scroll" ||
    sourceId.includes("morkborg.sacred-scrolls") ||
    sourceId.includes("morkborg.unclean-scrolls")
  ) {
    return false;
  }
});

Hooks.on("preCreateChatMessage", (message, data) => {
  const content = data.content || "";
  const flavor = data.flavor || "";
  const isScrollRoll =
    content.includes("Sacred Scrolls") ||
    content.includes("Unclean Scrolls") ||
    flavor.includes("Sacred Scrolls") ||
    flavor.includes("Unclean Scrolls") ||
    (message.rolls?.length > 0 && /Sacred Scrolls|Unclean Scrolls/i.test(flavor + content));

  // Bloqueia mensagens extras de sorteio de pergaminhos disparadas na evolução (sem timeout)
  if (rbEvolucaoEmAndamento && isScrollRoll) {
    return false;
  }

  if (!content.includes("Get Better")) {
    rbEvolucaoEmAndamento = false;
    return;
  }

  rbEvolucaoEmAndamento = true;

  const actor = game.actors.get(data.speaker?.actor);
  const attrs = actor?.system?.abilities || {};

  // Calcula o resultado de 1d6 coerente com o ganho ou perda do atributo
  const simularDadoAtributo = (chaveAttr, ganhou) => {
    const valAtual = Number(attrs[chaveAttr]?.value ?? 0);
    if (ganhou) {
      const min = Math.max(1, Math.min(6, valAtual));
      return Math.floor(Math.random() * (6 - min + 1)) + min;
    } else {
      const max = Math.max(1, Math.min(6, valAtual - 1));
      return Math.floor(Math.random() * max) + 1;
    }
  };

  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = content;

  // Remove de trás para frente todos os nós que contenham resquícios de escombros
  const todosNos = Array.from(tempDiv.querySelectorAll("*")).reverse();
  for (const el of todosNos) {
    if (el.children.length > 0) continue;
    const txt = el.textContent.trim().toLowerCase();
    if (
      txt.includes("left in the debris") ||
      txt === "nothing" ||
      txt.includes("sacred scroll") ||
      txt.includes("unclean scroll") ||
      /\d+\s*silver/.test(txt)
    ) {
      const pai = el.parentElement;
      el.remove();
      if (pai && pai !== tempDiv && pai.textContent.trim() === "") {
        pai.remove();
      }
    }
  }

  const mapaAtributos = {
    Strength: { pt: "Força", key: "strength" },
    Força: { pt: "Força", key: "strength" },
    Agility: { pt: "Agilidade", key: "agility" },
    Agilidade: { pt: "Agilidade", key: "agility" },
    Presence: { pt: "Presença", key: "presence" },
    Presença: { pt: "Presença", key: "presence" },
    Toughness: { pt: "Vigor", key: "toughness" },
    Vigor: { pt: "Vigor", key: "toughness" }
  };

  let traduzido = tempDiv.innerHTML
    .replace(/Get Better/g, "EVOLUÇÃO DO CAMARADA")
    .replace(/Gain (\d+) (?:PV|HP)/gi, (_, pv) =>
      `Ganha +${pv} PV <span style="font-size:13px; opacity:0.85;">(1d6: ${pv})</span>`
    )
    .replace(/Gain 1 (Força|Agilidade|Presença|Vigor|Strength|Agility|Presence|Toughness)/gi, (_, attr) => {
      const info = mapaAtributos[attr] || { pt: attr, key: "strength" };
      const dado = simularDadoAtributo(info.key, true);
      return `Ganha +1 em ${info.pt} <span style="font-size:13px; opacity:0.85;">(1d6 &ge; atual : ${dado})</span>`;
    })
    .replace(/Lose 1 (Força|Agilidade|Presença|Vigor|Strength|Agility|Presence|Toughness)/gi, (_, attr) => {
      const info = mapaAtributos[attr] || { pt: attr, key: "strength" };
      const dado = simularDadoAtributo(info.key, false);
      return `Perde -1 em ${info.pt} <span style="font-size:13px; opacity:0.85;">(1d6 &lt; atual : ${dado})</span>`;
    });

  traduzido += `
    <div style="font-size: 12px; text-align: center; padding: 6px 8px; opacity: 0.85; border-top: 1px solid rgba(200,16,46,0.3); margin-top: 4px;">
      Equipamento adicional apenas se concedido pelo <strong>Soviete Supremo</strong>.
    </div>
  `;

  message.updateSource({ content: traduzido });
});

// ==========================================================================
// FICHA DO PERSONAGEM: Cabeçalho Customizado + Aba "Evolução"
// ==========================================================================

Hooks.on("renderActorSheet", (app, html) => {
  const el = html instanceof HTMLElement ? html : html?.[0];
  if (!el) return;

  const actor = app.actor;
  const sheetHeader = el.querySelector(".sheet-header");
  const headerCol1 = el.querySelector(".sheet-header .header-col1");
  const headerCol2 = el.querySelector(".sheet-header .header-col2");
  const headerCol3 = el.querySelector(".sheet-header .header-col3");
  const nameRow = el.querySelector(".sheet-header .name-row");
  const buttonsRow = el.querySelector(".sheet-header .buttons-row");

  if (!sheetHeader || !headerCol1 || !headerCol2) return;

  // 1. Botão de sortear nome ao lado do nome
  if (nameRow && !nameRow.querySelector(".rb-sheet-nome-btn")) {
    const nameInput = nameRow.querySelector('input[name="name"]');
    if (nameInput) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rb-sheet-nome-btn";
      btn.title = "Gerar Nome Revolucionário";
      btn.innerHTML = '<i class="fas fa-dice"></i>';
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        game.redborg?.abrirGeradorNomes(actor?.id);
      });
      nameInput.insertAdjacentElement("afterend", btn);
    }
  }

  // 2. Remodelagem do cabeçalho (Nome topo | Foto + Status | Atributos + Botões)
  if (!sheetHeader.dataset.rbLayoutDone) {
    sheetHeader.dataset.rbLayoutDone = "true";
    sheetHeader.classList.add("rb-custom-header");

    if (nameRow) {
      sheetHeader.insertBefore(nameRow, headerCol1);
    }

    const middleWrap = document.createElement("div");
    middleWrap.className = "rb-header-middle";
    sheetHeader.insertBefore(middleWrap, headerCol1);
    middleWrap.appendChild(headerCol1);
    middleWrap.appendChild(headerCol2);

    if (headerCol3) {
      headerCol3.classList.add("rb-abilities-horizontal");
      sheetHeader.appendChild(headerCol3);
    }
    if (buttonsRow) {
      buttonsRow.classList.add("rb-buttons-full");
      sheetHeader.appendChild(buttonsRow);
    }
  }

  // 3. Adiciona a 5ª Aba "Evolução" ao lado de "Cantos/Símbolos"
  const sheetTabs = el.querySelector(".sheet-tabs");
  const sheetBody = el.querySelector(".sheet-body");

  if (actor && sheetTabs && sheetBody && !sheetTabs.querySelector('[data-tab="rb-evolucao"]')) {
    const tabLink = document.createElement("a");
    tabLink.className = "item";
    tabLink.dataset.tab = "rb-evolucao";
    tabLink.textContent = "Evolução";
    sheetTabs.appendChild(tabLink);

    const { itemClasse, opcoes } = extrairOpcoesEvolucaoClasse(actor);
    const evolucoesAdquiridas = actor.items.filter(i => i.type === "feat" && i.name.startsWith("Evolução:"));

    const optionsSelectHtml = opcoes.length > 0
      ? opcoes.map(o => `<option value="${o.numero}">${o.numero}. ${o.textoCompleto}</option>`).join("")
      : `<option value="">Nenhuma lista de evolução encontrada na classe atual</option>`;

    const listaAdquiridasHtml = evolucoesAdquiridas.length > 0
      ? evolucoesAdquiridas.map(evItem => `
          <div class="rb-evo-card" data-item-id="${evItem.id}">
            <div class="rb-evo-card-header">
              <strong>${evItem.name}</strong>
              <button type="button" class="rb-evo-del-btn" data-item-id="${evItem.id}" title="Remover evolução">
                <i class="fas fa-trash"></i>
              </button>
            </div>
            <div class="rb-evo-card-body">${evItem.system?.description || ""}</div>
          </div>
        `).join("")
      : `<p style="opacity: 0.75; font-style: italic;">Nenhuma melhoria de classe adquirida ainda.</p>`;

    const nomeClasseNorm = (itemClasse?.name || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    const isSemClasse = !itemClasse || nomeClasseNorm.includes("sem classe") || nomeClasseNorm.includes("povo comum");

    const avisoSemClasseHtml = `
      <div style="padding: 12px; border: 1px solid var(--rb-gold); background: rgba(212, 175, 55, 0.1); line-height: 1.45;">
        <strong style="color: var(--rb-gold);">Regra de Evolução — Povo Comum (Sem Classe):</strong><br/>
        Camaradas do Povo Comum não possuem tabela de 6 melhorias exclusivas de classe. Quando o <strong>Soviete Supremo</strong> autorizar uma evolução, clique no botão <strong>EVOLUIR</strong> no cabeçalho da ficha para rolar seus <strong>Pontos de Vida (PV)</strong> e alterações de <strong>Atributos</strong> (e receba equipamentos adicionais caso o Soviete Supremo conceda).
      </div>
    `;

    const controlesClasseHtml = isSemClasse ? avisoSemClasseHtml : `
      <p style="font-size: 13px; margin-bottom: 10px; opacity: 0.9;">
        Quando o Soviete Supremo autorizar uma evolução (após rolar PV e atributos no botão <strong>Evoluir</strong>), escolha uma melhoria abaixo ou role <strong>1d6</strong>:
      </p>

      <div class="rb-evo-controls">
        <select id="rb-tab-evo-select" ${opcoes.length === 0 ? "disabled" : ""}>
          ${optionsSelectHtml}
        </select>
        <div class="rb-evo-actions">
          <button type="button" id="rb-tab-evo-escolher" ${opcoes.length === 0 ? "disabled" : ""}>
            <i class="fas fa-check"></i> Adquirir Selecionada
          </button>
          <button type="button" id="rb-tab-evo-rolar" ${opcoes.length === 0 ? "disabled" : ""}>
            <i class="fas fa-dice-d6"></i> Rolar 1d${opcoes.length || 6} Aleatório
          </button>
        </div>
      </div>
    `;

    const tabPane = document.createElement("div");
    tabPane.className = "tab rb-evolucao-tab";
    tabPane.dataset.group = "primary";
    tabPane.dataset.tab = "rb-evolucao";
    tabPane.innerHTML = `
      <div style="padding: 8px 4px;">
        <h2 style="margin-bottom: 6px;">Melhorias de Classe — ${itemClasse ? itemClasse.name : "Sem Classe"}</h2>
        ${controlesClasseHtml}
        <hr style="border-color: var(--rb-red); margin: 12px 0;" />
        <h3>Evoluções Adquiridas (${evolucoesAdquiridas.length})</h3>
        <div class="rb-evo-list">
          ${listaAdquiridasHtml}
        </div>
      </div>
    `;
    sheetBody.appendChild(tabPane);

    // Helper para ativar a aba Evolução visualmente e no controlador do Foundry
    const ativarAbaEvolucao = () => {
      const allTabLinks = Array.from(sheetTabs.querySelectorAll(".item[data-tab]"));
      const allTabPanes = Array.from(sheetBody.querySelectorAll(".tab[data-tab]"));
      allTabLinks.forEach(t => t.classList.remove("active"));
      allTabPanes.forEach(p => p.classList.remove("active"));
      tabLink.classList.add("active");
      tabPane.classList.add("active");
      if (app._tabs?.[0]) {
        app._tabs[0].active = "rb-evolucao";
      }
    };

    const btnEscolher = tabPane.querySelector("#rb-tab-evo-escolher");
    const btnRolar = tabPane.querySelector("#rb-tab-evo-rolar");
    const selectEl = tabPane.querySelector("#rb-tab-evo-select");

    if (btnEscolher && selectEl) {
      btnEscolher.addEventListener("click", async (ev) => {
        ev.preventDefault();
        const num = Number(selectEl.value);
        const escolhida = opcoes.find(o => o.numero === num) || opcoes[0];
        if (escolhida) {
          app._rbManterAbaEvolucao = true;
          await aplicarEvolucaoClasse(actor, itemClasse, escolhida, false);
        }
      });
    }

    if (btnRolar) {
      btnRolar.addEventListener("click", async (ev) => {
        ev.preventDefault();
        const roll = await new Roll(`1d${opcoes.length}`).evaluate();
        const sorteada = opcoes[roll.total - 1] || opcoes[0];
        if (sorteada) {
          app._rbManterAbaEvolucao = true;
          await aplicarEvolucaoClasse(actor, itemClasse, sorteada, true);
        }
      });
    }

    tabPane.querySelectorAll(".rb-evo-del-btn").forEach(btnDel => {
      btnDel.addEventListener("click", async (ev) => {
        ev.preventDefault();
        const itemId = btnDel.dataset.itemId;
        if (itemId) {
          app._rbManterAbaEvolucao = true;
          await actor.deleteEmbeddedDocuments("Item", [itemId]);
        }
      });
    });

    tabLink.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      app._rbManterAbaEvolucao = true;
      ativarAbaEvolucao();
    });

    Array.from(sheetTabs.querySelectorAll(".item[data-tab]")).forEach(link => {
      if (link === tabLink) return;
      link.addEventListener("click", () => {
        app._rbManterAbaEvolucao = false;
        tabLink.classList.remove("active");
        tabPane.classList.remove("active");
      });
    });

    if (app._rbManterAbaEvolucao) {
      ativarAbaEvolucao();
    }
  }
});

// ==========================================================================
// ASSISTENTE PASSO A PASSO DE CRIAÇÃO DE REVOLUCIONÁRIO
// ==========================================================================

function converter3d6ParaModificador(soma) {
  if (soma <= 4) return -3;
  if (soma <= 6) return -2;
  if (soma <= 8) return -1;
  if (soma <= 12) return 0;
  if (soma <= 14) return 1;
  if (soma <= 16) return 2;
  return 3;
}

async function rolarEmTabelaCompendio(...termos) {
  const pack = game.packs.get("red-borg-ptbr.tabelas");
  if (!pack) return null;
  const index = await pack.getIndex();

  const normalizar = (str) =>
    (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const termosNorm = termos.map(normalizar);
  const entrada = index.find(t => termosNorm.includes(normalizar(t.name))) ||
    index.find(t => {
      const nome = normalizar(t.name);
      return termosNorm.some(termo => nome.includes(termo));
    });
  if (!entrada) return null;

  const tabela = await pack.getDocument(entrada._id);
  const draw = await tabela.draw({ displayChat: false });
  const resultado = draw.results?.[0];
  if (!resultado) return null;

  let itemCompendio = null;
  if (resultado.documentCollection && resultado.documentId) {
    const itemPack = game.packs.get(resultado.documentCollection);
    if (itemPack) {
      itemCompendio = await itemPack.getDocument(resultado.documentId);
    }
  }

  // Limpa tags HTML caso o resultado venha formatado
  const rawTexto = resultado.text || resultado.name || resultado.description || itemCompendio?.name || "";
  const temp = document.createElement("div");
  temp.innerHTML = rawTexto;
  const textoLimpo = temp.textContent.trim();

  return {
    texto: textoLimpo || "Item sorteado",
    item: itemCompendio
  };
}

class RedBorgAssistenteCriacao extends Application {
  constructor(classesDisponiveis = []) {
    super({
      id: "rb-wizard-criacao",
      title: "Assistente de Recrutamento — Passo a Passo",
      width: 560,
      height: "auto",
      resizable: true
    });

    this.classesDisponiveis = classesDisponiveis;
    const inicial = gerarNomeRevolucionario("aleatoria");

    this.estado = {
      etapa: 1,
      nome: inicial.comAlcunha,
      origem: "aleatoria",
      incluirAlcunha: true,
      classeId: classesDisponiveis[0]?.id || "",
      atributos: {
        strength: { dado: null, base: 0, bonusClasse: 0 },
        agility: { dado: null, base: 0, bonusClasse: 0 },
        presence: { dado: null, base: 0, bonusClasse: 0 },
        toughness: { dado: null, base: 0, bonusClasse: 0 }
      },
      pvDado: null,
      pvTotal: null,
      fervorDado: null,
      recursosDado: null,
      equipamentos: {},
      tracos: {
        personalidade: "",
        cicatriz: "",
        vicio: ""
      }
    };

    this._aplicarBonusClasseSelecionada();
  }

  _getClasseAtual() {
    return this.classesDisponiveis.find(c => c.id === this.estado.classeId) || null;
  }

  _isSemClasse() {
    const cls = this._getClasseAtual();
    if (!cls) return true;
    const norm = cls.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return norm.includes("sem classe") || norm.includes("povo comum");
  }

  _aplicarBonusClasseSelecionada() {
    const cls = this._getClasseAtual();
    const ab = cls?.system?.abilities || {};
    this.estado.atributos.strength.bonusClasse = Number(ab.strength?.value ?? ab.strength ?? 0);
    this.estado.atributos.agility.bonusClasse = Number(ab.agility?.value ?? ab.agility ?? 0);
    this.estado.atributos.presence.bonusClasse = Number(ab.presence?.value ?? ab.presence ?? 0);
    this.estado.atributos.toughness.bonusClasse = Number(ab.toughness?.value ?? ab.toughness ?? 0);
  }

  // PV iniciais fixos (Red Borg): 8 + Vigor; a classe pode alterar a base (Stakhanovista 12, Burocrata/Hacktivista 6)
  _getPvBase() {
    const cls = this._getClasseAtual();
    const v = Number(String(cls?.system?.startingHitPoints ?? "").replace(/[^0-9]/g, ""));
    return String(Number.isFinite(v) && v > 0 ? v : 8);
  }

  // Lista de tabelas de equipamento da classe (a partir de startingRolls, ignorando Origens)
  _getSlotsEquip() {
    const cls = this._getClasseAtual();
    const linhas = String(cls?.system?.startingRolls || "").split("\n").map(l => l.trim()).filter(Boolean);
    const slots = [];
    for (const l of linhas) {
      const partes = l.split(",");
      if (partes.length < 3) continue;
      const qtd = Math.max(1, Number(partes[partes.length - 1]) || 1);
      const nome = partes.slice(1, -1).join(",").trim();
      if (/^origens/i.test(nome)) continue;
      for (let i = 0; i < qtd; i++) slots.push({ key: `${slots.length}`, label: nome.replace(/\s*\(1d[^)]*\)\s*$/i, "") + (qtd > 1 ? ` #${i + 1}` : ""), tabela: nome });
    }
    return slots;
  }

  _getFormulaClasse(campo, padrao) {
    const cls = this._getClasseAtual();
    const val = cls?.system?.[campo];
    if (typeof val === "string" && val.trim()) return val.trim();
    if (val && typeof val.die === "string" && val.die.trim()) return val.die.trim();
    return padrao;
  }

  _renderInner() {
    const e = this.estado;
    const cls = this._getClasseAtual();
    const semClasse = this._isSemClasse();

    const etapasLabels = [
      "1. Identidade & Classe",
      "2. Atributos",
      "3. PV & Recursos",
      "4. Equipamento",
      "5. Origem & Finalizar"
    ];

    const stepperHtml = `
      <div class="rb-wiz-stepper">
        ${etapasLabels.map((lbl, i) => `
          <div class="rb-wiz-step ${e.etapa === i + 1 ? "active" : ""} ${e.etapa > i + 1 ? "done" : ""}" data-step="${i + 1}">
            ${lbl}
          </div>
        `).join("")}
      </div>
    `;

    let corpoHtml = "";

    if (e.etapa === 1) {
      const opcoesClasses = this.classesDisponiveis.map(c =>
        `<option value="${c.id}" ${c.id === e.classeId ? "selected" : ""}>${c.name}</option>`
      ).join("");

      const descClasse = cls?.system?.description || "<p>Selecione uma classe para visualizar suas regras e equipamentos iniciais.</p>";

      corpoHtml = `
        <div class="rb-wiz-section">
          <div class="rb-wiz-field">
            <label>Nome do Revolucionário:</label>
            <div style="display:flex; gap:6px;">
              <input type="text" id="rb-wiz-nome" value="${e.nome.replace(/"/g, "&quot;")}" style="flex:1;" />
              <button type="button" id="rb-wiz-sortear-nome" style="flex:0 0 auto; padding:0 10px;">
                <i class="fas fa-dice"></i> Sortear
              </button>
            </div>
          </div>

          <div style="display:flex; gap:10px; align-items:center; margin-bottom:10px;">
            <select id="rb-wiz-origem" style="flex:1;">
              <option value="aleatoria" ${e.origem === "aleatoria" ? "selected" : ""}>Origem Aleatória</option>
              <option value="russa" ${e.origem === "russa" ? "selected" : ""}>Origem Russa</option>
              <option value="italiana" ${e.origem === "italiana" ? "selected" : ""}>Origem Italiana</option>
              <option value="francesa" ${e.origem === "francesa" ? "selected" : ""}>Origem Francesa</option>
              <option value="brasileira" ${e.origem === "brasileira" ? "selected" : ""}>Origem Brasileira (Comum)</option>
            </select>
            <label style="display:flex; align-items:center; gap:5px; cursor:pointer; font-size:13px;">
              <input type="checkbox" id="rb-wiz-alcunha" ${e.incluirAlcunha ? "checked" : ""} />
              Com alcunha
            </label>
          </div>

          <div class="rb-wiz-field">
            <label>Classe Revolucionária:</label>
            <select id="rb-wiz-classe" style="width:100%; height:34px;">
              ${opcoesClasses}
            </select>
          </div>

          <div class="rb-wiz-class-preview">
            ${descClasse}
          </div>
        </div>
      `;
    } else if (e.etapa === 2) {
      const listaAttrs = [
        { key: "strength", sigla: "FOR", nome: "Força" },
        { key: "agility", sigla: "AGI", nome: "Agilidade" },
        { key: "presence", sigla: "PRE", nome: "Presença" },
        { key: "toughness", sigla: "VIG", nome: "Vigor" }
      ];

      const avisoSemClasse = semClasse
        ? `<p style="font-size:13px; opacity:0.9;"><strong>Regra do Povo Comum (Sem Classe):</strong> role <strong>4d6 e descarte o menor resultado</strong> em todos os atributos (Red Borg, pág. 22).</p>`
        : `<p style="font-size:13px; opacity:0.9;">Role <strong>3d6</strong> para cada atributo. Os modificadores da classe <strong>${cls?.name || ""}</strong> já são somados automaticamente.</p>`;

      corpoHtml = `
        <div class="rb-wiz-section">
          ${avisoSemClasse}
          <div style="margin: 8px 0; text-align:right;">
            <button type="button" id="rb-wiz-rolar-todos-attrs">
              <i class="fas fa-dice"></i> Rolar Todos os Atributos
            </button>
          </div>
          <div class="rb-wiz-attr-grid">
            ${listaAttrs.map(a => {
        const st = e.atributos[a.key];
        const finalVal = st.dado !== null ? st.base + st.bonusClasse : "—";
        const formula = semClasse ? "4d6kh3" : "3d6";
        return `
                <div class="rb-wiz-attr-card">
                  <div class="rb-wiz-attr-title">${a.sigla} — ${a.nome}</div>
                  <div class="rb-wiz-attr-val">${finalVal !== "—" && finalVal >= 0 ? `+${finalVal}` : finalVal}</div>
                  <div class="rb-wiz-attr-sub">
                    ${st.dado !== null ? `Dado (${formula}): ${st.dado} → Base ${st.base >= 0 ? `+${st.base}` : st.base} | Classe ${st.bonusClasse >= 0 ? `+${st.bonusClasse}` : st.bonusClasse}` : `Fórmula: ${formula}`}
                  </div>
                  <button type="button" class="rb-wiz-rolar-attr" data-attr="${a.key}">
                    <i class="fas fa-dice-d6"></i> Rolar ${formula}
                  </button>
                </div>
              `;
      }).join("")}
          </div>
        </div>
      `;
    } else if (e.etapa === 3) {
      const vigFinal = e.atributos.toughness.base + e.atributos.toughness.bonusClasse;
      const formulaPv = this._getPvBase();
      const formulaFervor = this._getFormulaClasse("omens", "1d2");
      const formulaRecursos = this._getFormulaClasse("silver", "2d6*10");

      corpoHtml = `
        <div class="rb-wiz-section">
          <div class="rb-wiz-stat-row">
            <div>
              <strong>Pontos de Vida (PV):</strong> ${formulaPv} (fixo) + Vigor (${vigFinal >= 0 ? `+${vigFinal}` : vigFinal}) [mínimo 1]
              <div style="font-size:13px; color:var(--rb-gold);">
                ${e.pvTotal !== null ? `Rolado: ${e.pvDado} → <strong>${e.pvTotal} PV</strong>` : "Ainda não rolado"}
              </div>
            </div>
            <button type="button" id="rb-wiz-rolar-pv"><i class="fas fa-heart"></i> Calcular PV</button>
          </div>

          <div class="rb-wiz-stat-row">
            <div>
              <strong>Pontos de Fervor:</strong> ${formulaFervor}
              <div style="font-size:13px; color:var(--rb-gold);">
                ${e.fervorDado !== null ? `Resultado: <strong>${e.fervorDado}</strong>` : "Ainda não rolado"}
              </div>
            </div>
            <button type="button" id="rb-wiz-rolar-fervor"><i class="fas fa-fire"></i> Rolar Fervor</button>
          </div>

          <div class="rb-wiz-stat-row">
            <div>
              <strong>Recursos Iniciais:</strong> ${formulaRecursos}
              <div style="font-size:13px; color:var(--rb-gold);">
                ${e.recursosDado !== null ? `Resultado: <strong>${e.recursosDado}</strong>` : "Ainda não rolado"}
              </div>
            </div>
            <button type="button" id="rb-wiz-rolar-recursos"><i class="fas fa-coins"></i> Rolar Recursos</button>
          </div>

          <div style="margin-top:10px; text-align:right;">
            <button type="button" id="rb-wiz-rolar-tudo-st"><i class="fas fa-dice"></i> Rolar Todos os Status</button>
          </div>
        </div>
      `;
    } else if (e.etapa === 4) {
      const slots = this._getSlotsEquip();

      corpoHtml = `
        <div class="rb-wiz-section">
          <div style="margin-bottom:8px; text-align:right;">
            <button type="button" id="rb-wiz-rolar-todos-eq">
              <i class="fas fa-boxes"></i> Sortear Todo o Equipamento
            </button>
          </div>
          ${slots.map(s => `
            <div class="rb-wiz-stat-row">
              <div style="flex:1; padding-right:8px;">
                <strong>${s.label}:</strong>
                <div style="font-size:13px; color:var(--rb-gold);">
                  ${e.equipamentos[s.key]?.texto || "Nenhum item sorteado"}
                </div>
              </div>
              <button type="button" class="rb-wiz-rolar-eq" data-slot="${s.key}">
                <i class="fas fa-dice"></i> Sortear
              </button>
            </div>
          `).join("")}
        </div>
      `;
    } else if (e.etapa === 5) {
      corpoHtml = `
        <div class="rb-wiz-section">
          <div style="margin-bottom:8px; text-align:right;">
            <button type="button" id="rb-wiz-rolar-tracos">
              <i class="fas fa-theater-masks"></i> Sortear Traços, Cicatrizes e Vícios
            </button>
          </div>

          <div class="rb-wiz-field">
            <label>Traço de Personalidade:</label>
            <input type="text" id="rb-wiz-traco-pers" value="${e.tracos.personalidade.replace(/"/g, "&quot;")}" style="width:100%;" />
          </div>
          <div class="rb-wiz-field">
            <label>Cicatriz / Corpo Quebrado:</label>
            <input type="text" id="rb-wiz-traco-cic" value="${e.tracos.cicatriz.replace(/"/g, "&quot;")}" style="width:100%;" />
          </div>
          <div class="rb-wiz-field">
            <label>Vício / Hábito:</label>
            <input type="text" id="rb-wiz-traco-vic" value="${e.tracos.vicio.replace(/"/g, "&quot;")}" style="width:100%;" />
          </div>

          <div class="rb-wiz-summary">
            <strong>Resumo do Camarada:</strong> ${e.nome} (${cls?.name || "Sem Classe"}) —
            PV: ${e.pvTotal ?? 1} | Fervor: ${e.fervorDado ?? 1} | Recursos: ${e.recursosDado ?? 0}
          </div>
        </div>
      `;
    }

    const rodapeHtml = `
      <div class="rb-wiz-footer">
        <button type="button" id="rb-wiz-voltar" ${e.etapa === 1 ? "disabled" : ""}>
          <i class="fas fa-arrow-left"></i> Anterior
        </button>
        ${e.etapa < 5
        ? `<button type="button" id="rb-wiz-avancar">Próximo <i class="fas fa-arrow-right"></i></button>`
        : `<button type="button" id="rb-wiz-concluir" style="background:var(--rb-gold) !important; color:#111 !important; font-weight:bold;">
              <i class="fas fa-check-circle"></i> Criar Ficha do Revolucionário
            </button>`
      }
      </div>
    `;

    return $(`<div class="rb-wizard-container">${stepperHtml}${corpoHtml}${rodapeHtml}</div>`);
  }

  activateListeners(html) {
    super.activateListeners(html);
    const el = html[0];
    if (!el) return;

    // Navegação direta pelas abas do stepper
    el.querySelectorAll(".rb-wiz-step").forEach(st => {
      st.addEventListener("click", () => {
        this.estado.etapa = Number(st.dataset.step);
        this.render(true);
      });
    });

    // Etapa 1 listeners
    const nomeInput = el.querySelector("#rb-wiz-nome");
    if (nomeInput) {
      nomeInput.addEventListener("input", (ev) => { this.estado.nome = ev.target.value; });
    }
    const origemSel = el.querySelector("#rb-wiz-origem");
    if (origemSel) {
      origemSel.addEventListener("change", (ev) => { this.estado.origem = ev.target.value; });
    }
    const alcunhaChk = el.querySelector("#rb-wiz-alcunha");
    if (alcunhaChk) {
      alcunhaChk.addEventListener("change", (ev) => { this.estado.incluirAlcunha = ev.target.checked; });
    }
    const btnSortearNome = el.querySelector("#rb-wiz-sortear-nome");
    if (btnSortearNome) {
      btnSortearNome.addEventListener("click", () => {
        const res = gerarNomeRevolucionario(this.estado.origem);
        this.estado.nome = this.estado.incluirAlcunha ? res.comAlcunha : res.nomeCompleto;
        this.render(true);
      });
    }
    const classeSel = el.querySelector("#rb-wiz-classe");
    if (classeSel) {
      classeSel.addEventListener("change", (ev) => {
        this.estado.classeId = ev.target.value;
        this.estado.equipamentos = {};
        this.estado.pvDado = null;
        this.estado.pvTotal = null;
        this._aplicarBonusClasseSelecionada();
        this.render(true);
      });
    }

    // Etapa 2 listeners (Atributos)
    const rolarAtributo = async (key) => {
      const formula = this._isSemClasse() ? "4d6kh3" : "3d6";
      const roll = await new Roll(formula).evaluate();
      this.estado.atributos[key].dado = roll.total;
      this.estado.atributos[key].base = converter3d6ParaModificador(roll.total);
    };

    el.querySelectorAll(".rb-wiz-rolar-attr").forEach(btn => {
      btn.addEventListener("click", async () => {
        await rolarAtributo(btn.dataset.attr);
        this.render(true);
      });
    });

    const btnTodosAttrs = el.querySelector("#rb-wiz-rolar-todos-attrs");
    if (btnTodosAttrs) {
      btnTodosAttrs.addEventListener("click", async () => {
        for (const k of ["strength", "agility", "presence", "toughness"]) {
          await rolarAtributo(k);
        }
        this.render(true);
      });
    }

    // Etapa 3 listeners (PV, Fervor, Recursos)
    const rolarPv = async () => {
      const formula = this._getPvBase();
      const roll = await new Roll(formula).evaluate();
      const vig = this.estado.atributos.toughness.base + this.estado.atributos.toughness.bonusClasse;
      this.estado.pvDado = roll.total;
      this.estado.pvTotal = Math.max(1, roll.total + vig);
    };
    const rolarFervor = async () => {
      const formula = this._getFormulaClasse("omens", "1d2");
      const roll = await new Roll(formula).evaluate();
      this.estado.fervorDado = roll.total;
    };
    const rolarRecursos = async () => {
      const formula = this._getFormulaClasse("silver", "2d6*10");
      const roll = await new Roll(formula).evaluate();
      this.estado.recursosDado = roll.total;
    };

    el.querySelector("#rb-wiz-rolar-pv")?.addEventListener("click", async () => { await rolarPv(); this.render(true); });
    el.querySelector("#rb-wiz-rolar-fervor")?.addEventListener("click", async () => { await rolarFervor(); this.render(true); });
    el.querySelector("#rb-wiz-rolar-recursos")?.addEventListener("click", async () => { await rolarRecursos(); this.render(true); });
    el.querySelector("#rb-wiz-rolar-tudo-st")?.addEventListener("click", async () => {
      await rolarPv();
      await rolarFervor();
      await rolarRecursos();
      this.render(true);
    });

    // Etapa 4 listeners (Equipamentos)
    const sortearSlotEq = async (slotKey) => {
      const slot = this._getSlotsEquip().find(s => s.key === slotKey);
      if (!slot) return;
      const res = await rolarEmTabelaCompendio(slot.tabela);
      if (res) {
        this.estado.equipamentos[slotKey] = res;
      } else {
        ui.notifications.warn(`Tabela não encontrada no compêndio: ${slot.tabela}`);
      }
    };

    el.querySelectorAll(".rb-wiz-rolar-eq").forEach(btn => {
      btn.addEventListener("click", async () => {
        await sortearSlotEq(btn.dataset.slot);
        this.render(true);
      });
    });

    el.querySelector("#rb-wiz-rolar-todos-eq")?.addEventListener("click", async () => {
      for (const s of this._getSlotsEquip()) {
        await sortearSlotEq(s.key);
      }
      this.render(true);
    });

    // Etapa 5 listeners (Traços e Criação Final)
    el.querySelector("#rb-wiz-traco-pers")?.addEventListener("input", ev => { this.estado.tracos.personalidade = ev.target.value; });
    el.querySelector("#rb-wiz-traco-cic")?.addEventListener("input", ev => { this.estado.tracos.cicatriz = ev.target.value; });
    el.querySelector("#rb-wiz-traco-vic")?.addEventListener("input", ev => { this.estado.tracos.vicio = ev.target.value; });

    el.querySelector("#rb-wiz-rolar-tracos")?.addEventListener("click", async () => {
      const origem = await rolarEmTabelaCompendio("origens revolucionarias", "origem");
      if (origem) {
        this.estado.tracos.personalidade = origem.texto;
      } else {
        ui.notifications.warn("Tabela 'Origens Revolucionárias (1d20)' não encontrada no compêndio.");
      }
      this.render(true);
    });

    // Botões Voltar / Avançar / Concluir
    el.querySelector("#rb-wiz-voltar")?.addEventListener("click", () => {
      if (this.estado.etapa > 1) {
        this.estado.etapa--;
        this.render(true);
      }
    });

    el.querySelector("#rb-wiz-avancar")?.addEventListener("click", () => {
      if (this.estado.etapa < 5) {
        this.estado.etapa++;
        this.render(true);
      }
    });

    el.querySelector("#rb-wiz-concluir")?.addEventListener("click", async () => {
      await this._criarPersonagemFinal();
    });
  }

  async _criarPersonagemFinal() {
    const e = this.estado;
    const cls = this._getClasseAtual();

    const forVal = e.atributos.strength.base + e.atributos.strength.bonusClasse;
    const agiVal = e.atributos.agility.base + e.atributos.agility.bonusClasse;
    const preVal = e.atributos.presence.base + e.atributos.presence.bonusClasse;
    const vigVal = e.atributos.toughness.base + e.atributos.toughness.bonusClasse;
    const pv = e.pvTotal ?? Math.max(1, 4 + vigVal);
    const fervor = e.fervorDado ?? 1;
    const recursos = e.recursosDado ?? 0;

    const bioHtml = `
      <p><strong>Traço:</strong> ${e.tracos.personalidade || "—"}</p>
      <p><strong>Cicatriz:</strong> ${e.tracos.cicatriz || "—"}</p>
      <p><strong>Vício:</strong> ${e.tracos.vicio || "—"}</p>
    `;

    const actor = await Actor.create({
      name: e.nome || "Camarada Revolucionário",
      type: "character",
      img: cls?.img || "icons/svg/mystery-man.svg",
      prototypeToken: {
        name: e.nome || "Camarada Revolucionário"
      },
      system: {
        abilities: {
          strength: { value: forVal },
          agility: { value: agiVal },
          presence: { value: preVal },
          toughness: { value: vigVal }
        },
        hp: { value: pv, max: pv },
        omens: { value: fervor, max: fervor },
        silver: recursos,
        biography: bioHtml
      }
    });

    const itensParaCriar = [];
    if (cls) {
      itensParaCriar.push(cls.toObject());
    }

    // Itens fixos da classe (ex.: Bolsa do Médico, Paraquedas, Hino da Revolução)
    const startingItems = String(cls?.system?.startingItems || "").split("\n").map(l => l.trim()).filter(Boolean);
    for (const linha of startingItems) {
      const partes = linha.split(",");
      if (partes.length < 2) continue;
      const pack = game.packs.get(partes[0].trim());
      if (!pack) continue;
      const idx = await pack.getIndex();
      const ent = idx.find(i => i.name === partes.slice(1).join(",").trim());
      if (ent) {
        const doc = await pack.getDocument(ent._id);
        if (doc) itensParaCriar.push(doc.toObject());
      }
    }

    for (const eq of Object.values(e.equipamentos)) {
      if (!eq) continue;
      if (eq.item) {
        const obj = eq.item.toObject();
        if (obj.type === "weapon" || obj.type === "armor") {
          obj.system = obj.system || {};
          obj.system.equipped = true;
        }
        itensParaCriar.push(obj);
      } else if (eq.texto) {
        itensParaCriar.push({
          name: eq.texto,
          type: "misc",
          img: "icons/sundries/misc/box-wood-brown.webp"
        });
      }
    }

    if (itensParaCriar.length > 0) {
      await actor.createEmbeddedDocuments("Item", itensParaCriar);
    }

    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor }),
      content: `
        <div class="roll-card">
          <div class="card-title">NOVO CAMARADA RECRUTADO!</div>
          <div class="dr-modifier" style="font-size:14px;">${cls?.name || "Sem Classe"}</div>
          <div class="roll-row" style="font-size:15px; padding:8px;">
            <strong>${actor.name}</strong><br/>
            FOR ${forVal >= 0 ? `+${forVal}` : forVal} | AGI ${agiVal >= 0 ? `+${agiVal}` : agiVal} |
            PRE ${preVal >= 0 ? `+${preVal}` : preVal} | VIG ${vigVal >= 0 ? `+${vigVal}` : vigVal}<br/>
            PV: <strong>${pv}</strong> | Fervor: <strong>${fervor}</strong> | Recursos: <strong>${recursos}</strong>
          </div>
        </div>
      `
    });

    this.close();
    actor.sheet.render(true);
  }
}

// ==========================================================================
// MACROS AUTOMÁTICAS DO MÓDULO
// ==========================================================================

async function garantirMacrosRedBorg() {
  if (!game.user.isGM) return;

  const nomePasta = "Red Borg — Ferramentas";
  let pasta = game.folders.find(f => f.type === "Macro" && f.name === nomePasta);
  if (!pasta) {
    pasta = await Folder.create({
      name: nomePasta,
      type: "Macro",
      color: "#c8102e"
    });
  }

  const macrosDefinidas = [
    {
      name: "Como vai a Revolução?",
      type: "script",
      img: "icons/sundries/flags/banner-red.webp",
      command: "game.redborg.rolarAndamentoRevolucao();",
      slot: 1
    },
    {
      name: "Gerador de Nomes Revolucionários",
      type: "script",
      img: "icons/sundries/documents/document-official-seal.webp",
      command: "game.redborg.abrirGeradorNomes();",
      slot: 2
    },
    {
      name: "Assistente de Criação de Revolucionário",
      type: "script",
      img: "icons/sundries/documents/document-sealed-red-tan.webp",
      command: "game.redborg.abrirAssistenteCriacao();",
      slot: 3
    }
  ];

  for (const def of macrosDefinidas) {
    let macro = game.macros.find(m => m.name === def.name);
    if (!macro) {
      macro = await Macro.create({
        name: def.name,
        type: def.type,
        img: def.img,
        command: def.command,
        folder: pasta.id,
        ownership: { default: 2 }
      });
    }

    if (!game.user.hotbar[def.slot]) {
      await game.user.assignHotbarMacro(macro, def.slot);
    }
  }
}

// ==========================================================================
// INICIALIZAÇÃO PRINCIPAL (HOOK READY)
// ==========================================================================

Hooks.once("ready", async () => {
  console.log("Red Borg PT-BR | Inicializando módulo...");

  // Opção de acessibilidade/leitura: alternar entre fontes temáticas e fontes padrão limpas
  const aplicarPreferenciaFontes = (usarPadrao) => {
    document.body.classList.toggle("rb-clean-fonts", Boolean(usarPadrao));
  };

  game.settings.register("red-borg-ptbr", "eventosRevolucao", {
    name: "Eventos da Revolução já ocorridos",
    scope: "world",
    config: false,
    type: Array,
    default: []
  });

  game.settings.register("red-borg-ptbr", "usarFontesPadrao", {
    name: "Usar fontes padrão de alta legibilidade",
    hint: "Substitui as fontes estilizadas do Red Borg (Snowstorm / Stencil) por fontes limpas padrão do Foundry VTT para facilitar a leitura.",
    scope: "client",
    config: true,
    type: Boolean,
    default: false,
    onChange: (valor) => aplicarPreferenciaFontes(valor)
  });

  aplicarPreferenciaFontes(game.settings.get("red-borg-ptbr", "usarFontesPadrao"));

  atualizarBotoesDiretorioAtores();

  game.redborg = game.redborg || {};
  game.redborg.reconstruirCompendios = reconstruirTodosCompendios;
  game.redborg.gerarNome = gerarNomeRevolucionario;

  game.redborg.abrirAssistenteCriacao = async () => {
    const classesPack = game.packs.get("red-borg-ptbr.classes");
    const docs = classesPack ? await classesPack.getDocuments() : [];
    docs.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    new RedBorgAssistenteCriacao(docs).render(true);
  };

  // Macro 1: Como vai a Revolução?
  game.redborg.rolarAndamentoRevolucao = () => {
    const sortearTabelaRev = async () => {
      const pack = game.packs.get("red-borg-ptbr.tabelas");
      let table = null;
      if (pack) {
        const index = await pack.getIndex();
        const entry = index.find(i => i.name.toLowerCase().includes("andamento da revolu"));
        if (entry) table = await pack.getDocument(entry._id);
      }
      if (!table) table = game.tables.find(t => t.name.toLowerCase().includes("andamento da revolu"));
      if (!table) {
        ui.notifications.warn("Tabela 'Andamento da Revolução' não encontrada no compêndio red-borg-ptbr.tabelas.");
        return;
      }

      // Eventos já ocorridos nesta campanha (nenhum evento acontece duas vezes; o 7º é sempre 7:7)
      let usados = [];
      try { usados = game.settings.get("red-borg-ptbr", "eventosRevolucao") || []; } catch (err) { usados = []; }
      let chave;
      if (usados.length >= 6 && !usados.includes("7:7")) {
        chave = "7:7";
      } else {
        const livres = [];
        for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (!usados.includes(`${a}:${b}`)) livres.push(`${a}:${b}`);
        if (!livres.length) chave = "7:7";
        else {
          // rola os dois d6 de verdade; se o evento já ocorreu, rola de novo
          let tentativa = 0;
          do {
            const r = await new Roll("1d6 + 1d6").evaluate();
            const dados = r.dice.flatMap(d => d.results.map(x => x.result));
            chave = `${dados[0]}:${dados[1]}`;
            tentativa++;
          } while (usados.includes(chave) && tentativa < 200);
          if (usados.includes(chave)) chave = livres[Math.floor(Math.random() * livres.length)];
        }
      }
      const [da, db] = chave.split(":").map(Number);
      const resultado = table.results.find(r => r.range[0] === da * 10 + db);
      try { await game.settings.set("red-borg-ptbr", "eventosRevolucao", [...usados, chave]); } catch (err) { /* ignorado */ }

      await ChatMessage.create({
        speaker: ChatMessage.getSpeaker(),
        content: `<div class="roll-card"><div class="card-title">REVÉS REVOLUCIONÁRIO — ${chave}</div><div class="roll-row" style="font-size:15px; padding:8px; text-align:left;">${resultado?.text || chave}</div><div style="font-size:12px; opacity:0.8; text-align:center;">Eventos já ocorridos: ${usados.length + 1}${chave === "7:7" ? " — o 7º evento é sempre 7:7" : ""}</div></div>`
      });
    };

    new Dialog({
      title: "Como vai a Revolução?",
      content: `
        <form style="padding: 8px 4px;">
          <div class="form-group" style="margin-bottom: 12px;">
            <label style="font-weight: bold;">Dado de Andamento da Campanha:</label>
            <select id="rb-dado-revolucao" style="width: 100%; margin-top: 4px;">
              <option value="1d100">d100 — A revolução apenas começou</option>
              <option value="1d20">d20 — Houve alguns problemas</option>
              <option value="1d10" selected>d10 — Estamos sendo massacrados</option>
              <option value="1d6">d6 — É um desastre</option>
              <option value="1d2">d2 — É cada um por si</option>
            </select>
          </div>
          <p style="font-size: 13px; opacity: 0.85;">
            Se o dado cair em <strong>1</strong>, um evento (dois d6, de 1:1 a 6:6) é sorteado automaticamente. Nenhum evento se repete e o sétimo evento é sempre <strong>7:7</strong>.
          </p>
        </form>
      `,
      buttons: {
        checar: {
          icon: '<i class="fas fa-dice-d20"></i>',
          label: "Checar o Dia",
          callback: async (html) => {
            const formula = html.find("#rb-dado-revolucao").val();
            const roll = await new Roll(formula).evaluate();
            const deuRuim = roll.total === 1;

            await roll.toMessage({
              speaker: ChatMessage.getSpeaker(),
              flavor: deuRuim
                ? `<div class="roll-card"><div class="card-title">REVÉS REVOLUCIONÁRIO!</div><div style="text-align:center; padding:6px;">O dado caiu em <strong>1</strong>! A contraofensiva do regime golpeia!</div></div>`
                : `<div class="roll-card"><div class="card-title">NENHUM REVÉS REVOLUCIONÁRIO HOJE...</div><div style="text-align:center; padding:6px;">Resultado: <strong>${roll.total}</strong>. A luta continua.</div></div>`
            });

            if (deuRuim) {
              await sortearTabelaRev();
            }
          }
        },
        sortearDireto: {
          icon: '<i class="fas fa-bolt"></i>',
          label: "Sortear Evento (2d6)",
          callback: async () => {
            await sortearTabelaRev();
          }
        },
        resetar: {
          icon: '<i class="fas fa-undo"></i>',
          label: "Zerar Eventos",
          callback: async () => {
            await game.settings.set("red-borg-ptbr", "eventosRevolucao", []);
            ui.notifications.info("Lista de eventos da Revolução zerada.");
          }
        }
      },
      default: "checar"
    }).render(true);
  };

  // Macro 2: Gerador de Nomes Revolucionários
  game.redborg.abrirGeradorNomes = (actorIdPreferido = null) => {
    const atoresPersonagens = game.actors.filter(a => a.type === "character" || a.type === "scvm" || a.isOwner);
    const tokenSelecionado = canvas?.tokens?.controlled?.[0]?.actor;
    const idPadrao = actorIdPreferido || tokenSelecionado?.id || atoresPersonagens[atoresPersonagens.length - 1]?.id || "";

    const opcoesAtores = [
      `<option value="">— Apenas sortear no chat (não alterar ficha) —</option>`,
      ...atoresPersonagens.map(a => `<option value="${a.id}" ${a.id === idPadrao ? "selected" : ""}>${a.name}</option>`)
    ].join("");

    new Dialog({
      title: "Gerador de Nomes Revolucionários",
      content: `
        <form style="padding: 8px 4px;">
          <div class="form-group" style="margin-bottom: 10px;">
            <label style="font-weight: bold;">Filtrar por Origem:</label>
            <select id="rb-origem-nome" style="width: 100%; margin-top: 4px;">
              <option value="aleatoria">Todas as Origens (Aleatório)</option>
              <option value="russa">Origem Russa</option>
              <option value="italiana">Origem Italiana</option>
              <option value="francesa">Origem Francesa</option>
              <option value="brasileira">Origem Brasileira (Comum)</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom: 10px;">
            <label style="font-weight: bold;">Atualizar Personagem:</label>
            <select id="rb-ator-alvo" style="width: 100%; margin-top: 4px;">
              ${opcoesAtores}
            </select>
          </div>
          <div class="form-group" style="margin-bottom: 6px;">
            <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
              <input type="checkbox" id="rb-incluir-alcunha" checked />
              Incluir alcunha / codinome revolucionário
            </label>
          </div>
        </form>
      `,
      buttons: {
        gerar: {
          icon: '<i class="fas fa-dice"></i>',
          label: "Sortear e Aplicar",
          callback: async (html) => {
            const origem = html.find("#rb-origem-nome").val();
            const usarAlcunha = html.find("#rb-incluir-alcunha").is(":checked");
            const atorId = html.find("#rb-ator-alvo").val();

            const res = gerarNomeRevolucionario(origem);
            const nomeFinal = usarAlcunha ? res.comAlcunha : res.nomeCompleto;

            let atorAtualizado = null;
            if (atorId) {
              const ator = game.actors.get(atorId);
              if (ator) {
                await ator.update({ name: nomeFinal });
                if (ator.prototypeToken) {
                  await ator.update({ "prototypeToken.name": nomeFinal });
                }
                atorAtualizado = ator;
              }
            }

            ChatMessage.create({
              speaker: ChatMessage.getSpeaker(),
              content: `
                <div class="roll-card">
                  <div class="card-title">IDENTIDADE REVOLUCIONÁRIA</div>
                  <div class="dr-modifier" style="font-size: 13px; opacity: 0.85;">${res.origemLabel}</div>
                  <div class="roll-row" style="padding: 8px; font-size: 18px; font-weight: bold;">
                    ${nomeFinal}
                  </div>
                  ${atorAtualizado ? `<div style="text-align:center; font-size:12px; padding-bottom:6px;">Ficha atualizada!</div>` : ""}
                </div>
              `
            });
          }
        }
      },
      default: "gerar"
    }).render(true);
  };

  await garantirMacrosRedBorg();

  const factory = CONFIG.MB?.scvmFactory;
  if (!factory) return;

  // Carrega automaticamente todas as classes do compêndio "red-borg-ptbr.classes"
  let redBorgClasses = [];
  const classesPack = game.packs.get("red-borg-ptbr.classes");
  if (classesPack) {
    const index = await classesPack.getIndex();
    redBorgClasses = index.map(entry => entry.uuid);
  }

  factory.classUuids = [];
  factory.groupedClassUuids = new Map([
    ["Red Borg", redBorgClasses]
  ]);

  if (game.user.isGM && redBorgClasses.length > 0) {
    const allowedMap = {};
    for (const uuid of redBorgClasses) {
      allowedMap[uuid] = true;
    }
    await game.settings.set("morkborg", "allowedScvmClasses", allowedMap);
    await game.settings.set("morkborg", "lastScvmfactorySelection", redBorgClasses);
  }

  // Vincula automaticamente as tabelas do compêndio pelo nome
  const tabelasPack = game.packs.get("red-borg-ptbr.tabelas");
  const tabelasIndex = tabelasPack ? await tabelasPack.getIndex() : [];

  const buscarTabelaUuid = (...termos) => {
    const encontrada = tabelasIndex.find(t => {
      const nome = t.name.toLowerCase();
      return termos.some(termo => nome.includes(termo.toLowerCase()));
    });
    return encontrada ? encontrada.uuid : null;
  };

  factory.foodItem = null;
  factory.waterItem = null;
  factory.namesTable = buscarTabelaUuid("nomes revolucionários", "gerador de nomes");
  factory.startingWeaponTable = buscarTabelaUuid("armas iniciais", "armas");
  factory.startingArmorTable = buscarTabelaUuid("proteções modernas", "armaduras iniciais", "armaduras");
  factory.startingEquipmentTable1 = buscarTabelaUuid("ferramentas modernas", "equipamento inicial 1");
  factory.startingEquipmentTable2 = buscarTabelaUuid("sobrevivência moderna", "equipamento inicial 2");
  factory.startingEquipmentTable3 = buscarTabelaUuid("itens de luxo modernos", "equipamento inicial 3");
  factory.terribleTraitsTable = buscarTabelaUuid("traços", "personalidade");
  factory.brokenBodiesTable = buscarTabelaUuid("cicatrizes", "corpos", "ferimentos");
  factory.badHabitsTable = buscarTabelaUuid("vícios", "hábitos");

  console.log("Red Borg PT-BR | Módulo carregado com sucesso!");
});