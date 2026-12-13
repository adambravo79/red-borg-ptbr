import json, re
from pathlib import Path

arq = Path("scripts/dados-compendios.js")
texto = arq.read_text(encoding="utf-8")
match = re.search(r"export const REDBORG_DADOS_COMPENDIOS = (\{.*\});", texto, re.S)
dados = json.loads(match.group(1))

# 1. Remove "der" dos PNJs
dados["pnjs"] = [p for p in dados["pnjs"] if p["name"] != "der"]

# 2. Remove duplicatas mantendo o primeiro registro de cada nome
for pack in ["medalhas-simbolos", "pnjs"]:
    vistos = set()
    unicos = []
    for item in dados[pack]:
        if item["name"] not in vistos:
            vistos.add(item["name"])
            unicos.append(item)
    dados[pack] = unicos

# 3. Padroniza armor e attack em pnjs para string (igual aos demais)
for p in dados["pnjs"]:
    sys = p.get("system", {})
    if isinstance(sys.get("armor"), dict):
        sys["armor"] = sys["armor"].get("description", "Nenhuma")
    if isinstance(sys.get("attack"), dict):
        sys["attack"] = sys["attack"].get("description", "")

arq.write_text(
    "// Gerado e limpo — edite os dados aqui para reconstruir os compêndios\n"
    f"export const REDBORG_DADOS_COMPENDIOS = {json.dumps(dados, ensure_ascii=False, indent=2)};\n",
    encoding="utf-8"
)
print("Limpeza concluída!", {k: len(v) for k, v in dados.items()})