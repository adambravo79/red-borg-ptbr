/* ==========================================================================
   RED BORG PT-BR — Script Principal do Módulo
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

// Ajusta o botão "Create Scum" -> "Criar Revolucionário" e adiciona o botão "Nome" ao lado
function atualizarBotoesDiretorioAtores(rootElement) {
  const container = rootElement instanceof HTMLElement ? rootElement : rootElement?.[0] || document.getElementById("actors");
  if (!container) return;

  const botoes = Array.from(container.querySelectorAll("button"));
  const btnScum = botoes.find(
    b => b.classList.contains("create-scvm") || b.textContent.toLowerCase().includes("create scvm") || b.textContent.toLowerCase().includes("create scum")
  );

  if (!btnScum) return;

  if (!btnScum.dataset.rbRenamed) {
    btnScum.innerHTML = '<i class="fas fa-fist-raised"></i> Criar Revolucionário';
    btnScum.dataset.rbRenamed = "true";
  }

  if (container.querySelector(".rb-gerar-nome-dir-btn")) return;

  const parent = btnScum.parentElement;
  if (parent) {
    parent.style.display = "flex";
    parent.style.gap = "4px";
    btnScum.style.flex = "2";
  }

  const btnNome = document.createElement("button");
  btnNome.type = "button";
  btnNome.className = "rb-gerar-nome-dir-btn";
  btnNome.title = "Sortear Nome Revolucionário e atualizar personagem";
  btnNome.style.flex = "1";
  btnNome.innerHTML = '<i class="fas fa-id-card"></i> Nome';
  btnNome.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    game.redborg?.abrirGeradorNomes();
  });

  btnScum.insertAdjacentElement("afterend", btnNome);
}

Hooks.on("renderActorDirectory", (app, html) => {
  atualizarBotoesDiretorioAtores(html);
  setTimeout(() => atualizarBotoesDiretorioAtores(html), 50);
  setTimeout(() => atualizarBotoesDiretorioAtores(html), 250);
});

// Remodela o cabeçalho da ficha:
// Topo: Nome + Dado | Meio: Foto ao lado de Classe/PV/Usos | Base: Atributos + Botões
Hooks.on("renderActorSheet", (app, html) => {
  const el = html instanceof HTMLElement ? html : html?.[0];
  if (!el) return;

  const sheetHeader = el.querySelector(".sheet-header");
  const headerCol1 = el.querySelector(".sheet-header .header-col1");
  const headerCol2 = el.querySelector(".sheet-header .header-col2");
  const headerCol3 = el.querySelector(".sheet-header .header-col3");
  const nameRow = el.querySelector(".sheet-header .name-row");
  const buttonsRow = el.querySelector(".sheet-header .buttons-row");

  if (!sheetHeader || !headerCol1 || !headerCol2) return;

  // 1. Adiciona o botão de sortear nome ao lado do input de nome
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
        game.redborg?.abrirGeradorNomes(app.actor?.id);
      });
      nameInput.insertAdjacentElement("afterend", btn);
    }
  }

  // 2. Reorganiza as faixas do cabeçalho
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
});

// Nomeia automaticamente novos personagens caso venham com nome padrão ou texto de origem
Hooks.on("preCreateActor", (actor, data) => {
  if (actor.type !== "character") return;
  const nomeAtual = data.name || "";
  if (!nomeAtual || nomeAtual.length > 35 || nomeAtual.toLowerCase().includes("new ") || nomeAtual.toLowerCase().includes("novo")) {
    const sorteado = gerarNomeRevolucionario("aleatoria");
    actor.updateSource({
      name: sorteado.comAlcunha,
      "prototypeToken.name": sorteado.comAlcunha
    });
  }
});
// Cria automaticamente as macros oficiais do módulo no mundo do GM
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

// Inicialização principal quando o Foundry estiver pronto
Hooks.once("ready", async () => {
  console.log("Red Borg PT-BR | Inicializando módulo...");

  atualizarBotoesDiretorioAtores();

  game.redborg = game.redborg || {};
  game.redborg.gerarNome = gerarNomeRevolucionario;

  // Macro 1: Como vai a Revolução?
  game.redborg.rolarAndamentoRevolucao = () => {
    const sortearTabelaRev = async () => {
      const pack = game.packs.get("red-borg-ptbr.tabelas");
      if (pack) {
        const index = await pack.getIndex();
        const entry = index.find(i => i.name.toLowerCase().includes("andamento da revolu"));
        if (entry) {
          const table = await pack.getDocument(entry._id);
          return table.draw();
        }
      }
      const worldTable = game.tables.find(t => t.name.toLowerCase().includes("andamento da revolu"));
      if (worldTable) return worldTable.draw();

      ui.notifications.warn("Tabela 'Andamento da Revolução' não encontrada no compêndio red-borg-ptbr.tabelas.");
    };

    new Dialog({
      title: "Como vai a Revolução?",
      content: `
        <form style="padding: 8px 4px;">
          <div class="form-group" style="margin-bottom: 12px;">
            <label style="font-weight: bold;">Dado de Andamento da Campanha:</label>
            <select id="rb-dado-revolucao" style="width: 100%; margin-top: 4px;">
              <option value="1d100">d100 — A Revolução apenas começou</option>
              <option value="1d20">d20 — Os primeiros confrontos irrompem</option>
              <option value="1d10" selected>d10 — As barricadas se espalham</option>
              <option value="1d6">d6 — O regime cambaleia</option>
              <option value="1d2">d2 — É cada um por si!</option>
            </select>
          </div>
          <p style="font-size: 13px; opacity: 0.85;">
            Se o dado cair em <strong>1</strong>, um <strong>Revés Revolucionário (2d6)</strong> é sorteado automaticamente.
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
        }
      },
      default: "checar"
    }).render(true);
  };

  // Macro 2 e Botão "Nome": Gerador de Nomes Revolucionários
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

  // 1. Busca AUTOMATICAMENTE todas as classes dentro do compêndio "red-borg-ptbr.classes"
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

  // 2. Vincula automaticamente as tabelas do compêndio "red-borg-ptbr.tabelas" pelo nome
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
// No bloco de vinculação de tabelas dentro do ready:
  factory.namesTable = buscarTabelaUuid("nomes revolucionários", "gerador de nomes");
  factory.startingWeaponTable = buscarTabelaUuid("armas iniciais", "armas");
  factory.startingArmorTable = buscarTabelaUuid("armaduras iniciais", "armaduras", "proteç");
  factory.startingEquipmentTable1 = buscarTabelaUuid("equipamento inicial 1", "equipamentos 1", "mochila");
  factory.startingEquipmentTable2 = buscarTabelaUuid("equipamento inicial 2", "equipamentos 2", "ferramentas");
  factory.startingEquipmentTable3 = buscarTabelaUuid("equipamento inicial 3", "equipamentos 3", "suprimentos");
  factory.terribleTraitsTable = buscarTabelaUuid("traços", "personalidade");
  factory.brokenBodiesTable = buscarTabelaUuid("cicatrizes", "corpos", "ferimentos");
  factory.badHabitsTable = buscarTabelaUuid("vícios", "hábitos");

  console.log("Red Borg PT-BR | Classes e Tabelas vinculadas automaticamente:", {
    classes: redBorgClasses.length,
    nomes: factory.namesTable,
    armas: factory.startingWeaponTable,
    armaduras: factory.startingArmorTable,
    equip1: factory.startingEquipmentTable1,
    equip2: factory.startingEquipmentTable2,
    equip3: factory.startingEquipmentTable3,
    traços: factory.terribleTraitsTable,
    corpos: factory.brokenBodiesTable,
    hábitos: factory.badHabitsTable
  });
});