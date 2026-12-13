import json
from pathlib import Path
import yaml

SOURCE_DIR = Path("packs/_source")
OUT_FILE = Path("scripts/dados-compendios.js")

PACKS = ["classes", "equipamentos", "medalhas-simbolos", "pnjs", "tabelas"]
dados = {p: [] for p in PACKS}

for pack in PACKS:
    pasta = SOURCE_DIR / pack
    if not pasta.exists():
        continue
    for arq in sorted(pasta.glob("*.yml")):
        doc = yaml.safe_load(arq.read_text(encoding="utf-8"))
        if not doc:
            continue
        # Remove metadados internos que o Foundry recria sozinho
        doc.pop("_stats", None)
        doc.pop("_key", None)
        if "results" in doc and isinstance(doc["results"], list):
            for r in doc["results"]:
                r.pop("_key", None)
                r.pop("_stats", None)
        dados[pack].append(doc)

conteudo_js = (
    "// Gerado a partir de packs/_source — edite os dados aqui para reconstruir os compêndios\n"
    f"export const REDBORG_DADOS_COMPENDIOS = {json.dumps(dados, ensure_ascii=False, indent=2)};\n"
)

OUT_FILE.write_text(conteudo_js, encoding="utf-8")
print(f"Sucesso! {sum(len(v) for v in dados.values())} documentos exportados para {OUT_FILE}")