# Red Borg — Edição Brasileira (PT-BR) + Code Red: Uprising (Foundry VTT)

Módulo completo de tradução, adaptação visual e compêndios para jogar **Red Borg** e o suplemento **Code Red: Uprising** (ambientação revolucionária do século XXI) no **Foundry VTT (v12)** utilizando o sistema **Mörk Borg**.

---

## Recursos Incluídos

* **Identidade Visual Oficial:** Tema em vermelho, preto e creme com tipografia customizada (`Stardos Stencil`, `Snowstorm Kraft` e `Snowstorm`) e cabeçalho remodelado da ficha de personagem para leitura clara de nomes longos, atributos e recursos.
* **Gerador de Revolucionários (`Criar Revolucionário`):**
  * Integra automaticamente as classes revolucionárias do **Red Borg** e as 3 classes modernas do **Code Red: Uprising** (**Propagandista**, **Burocrata do Partido** e **Hacktivista**).
  * Vincula automaticamente as tabelas de **Proteções Modernas**, **Ferramentas Modernas**, **Sobrevivência Moderna** e **Itens de Luxo Modernos**.
* **Gerador de Nomes Revolucionários:**
  * Disponível diretamente no botão **Nome** na aba de Atores, no ícone de dado (`🎲`) dentro da ficha do personagem e na macro da barra inferior.
  * Filtra por **Origem Russa**, **Italiana**, **Francesa**, **Brasileira (Comum)** ou **Aleatória**, com opção de incluir alcunha revolucionária e atualizar automaticamente a ficha e o token.
* **Macros Automáticas (instaladas na pasta *Red Borg — Ferramentas*):**
  1. **Como vai a Revolução?** — Painel com os dados de andamento (`d100`, `d20`, `d10`, `d6`, `d2`) que sorteia automaticamente um **Revés Revolucionário (2d6)** quando cai em `1`.
  2. **Gerador de Nomes Revolucionários** — Sorteia identidades e renomeia personagens com um clique.
* **Compêndios Agrupados (`Red Borg PT-BR`):**
  * `Red Borg: Classes Revolucionárias`
  * `Red Borg: Armas, Proteções e Equipamentos`
  * `Red Borg: Cantos e Símbolos`
  * `Red Borg: Tabelas da Revolução` (inclui Proteções, Ferramentas, Sobrevivência, Luxo, Hacks Cibernéticos, Falhas de Hacking — PEGO! e Coletivos Hackers)
  * `Red Borg: Forças do Regime e Inimigos`
  * `Red Borg: Regras, Cenário e Hacking`

---

## Instalação

1. Instale o sistema **Mörk Borg** (`morkborg`) no Foundry VTT v12.
2. Clone ou extraia este repositório dentro da pasta de módulos do Foundry:
   ```bash
   cd /caminho/para/FoundryData/Data/modules
   git clone <URL-DO-SEU-REPOSITORIO> red-borg-ptbr
   ```

3. Reinicie o servidor do Foundry VTT para carregar os compêndios.
4. No seu mundo, acesse **Configurações de Jogo → Gerenciar Módulos**, ative **Red Borg — Edição Brasileira (PT-BR) + Code Red: Uprising** e salve.

---

## Checklist para Manutenção / Novos Commits no Git

* Sempre que adicionar novos itens, classes, inimigos ou tabelas no Foundry, exporte-os para os compêndios dentro de `packs/` antes de fechar o mundo (o Foundry grava os dados nos bancos LevelDB dentro de `packs/`).
* Certifique-se de que não há `.gitignore` bloqueando a pasta `packs/` nem a pasta `assets/fonts/`.

---

## Créditos e Licenças

* **Red Borg:** Produzido por Mondiversi — Ideia original de Amos Pons, texto de Marco Marangoni, design gráfico de Umberto Spaticchia.
* **Code Red: Uprising:** Escrito e diagramado por Ilias Iovis (`https://iliasiovis.itch.io/`).
* **Licença de Compatibilidade:** Publicado sob a *Mörk Borg Third Party License*. Mörk Borg é propriedade de Ockult Örtmästare Games e Stockholm Kartell.