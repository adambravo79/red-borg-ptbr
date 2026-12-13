import { REDBORG_DADOS_COMPENDIOS } from "./dados-compendios.js";

const MAPA_DOCUMENTOS = {
  "classes": Item,
  "equipamentos": Item,
  "medalhas-simbolos": Item,
  "pnjs": Actor,
  "tabelas": RollTable,
  "diarios": JournalEntry
};

export async function reconstruirTodosCompendios({ apenasPack = null } = {}) {
  if (!game.user.isGM) {
    ui.notifications.error("Apenas o Soviete Supremo (GM) pode reconstruir os compêndios.");
    return;
  }

  const nomesPacks = apenasPack ? [apenasPack] : Object.keys(MAPA_DOCUMENTOS);
  ui.notifications.info(`Red Borg PT-BR | Reconstruindo ${nomesPacks.length} compêndio(s)...`);

  for (const nome of nomesPacks) {
    const collectionId = `red-borg-ptbr.${nome}`;
    const pack = game.packs.get(collectionId);
    const DocClass = MAPA_DOCUMENTOS[nome];
    const registros = REDBORG_DADOS_COMPENDIOS[nome] || [];

    if (!pack || !DocClass) {
      console.warn(`Red Borg PT-BR | Compêndio não encontrado: ${collectionId}`);
      continue;
    }

    const estavaTravado = pack.locked;
    if (estavaTravado) {
      await pack.configure({ locked: false });
    }

    // Limpa documentos existentes no compêndio
    const indexAtual = await pack.getIndex();
    const idsExistentes = indexAtual.map(e => e._id);
    if (idsExistentes.length > 0) {
      await DocClass.deleteDocuments(idsExistentes, { pack: collectionId });
    }

    // Insere os novos documentos mantendo os _id originais (keepId: true)
    if (registros.length > 0) {
      const clones = foundry.utils.deepClone(registros);
      await DocClass.createDocuments(clones, { pack: collectionId, keepId: true });
    }

    if (estavaTravado) {
      await pack.configure({ locked: true });
    }

    console.log(`Red Borg PT-BR | [${nome}] reconstruído com ${registros.length} documento(s).`);
  }

  ui.notifications.info("Red Borg PT-BR | Compêndios reconstruídos e travados com sucesso!");
}
