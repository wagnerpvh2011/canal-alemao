---
name: colab-gpu
description: Roda trabalhos pesados (render, voz, IA) na GPU grátis do Google Colab (conta vagner.nog.fernandes) e traz o resultado de volta. Use quando uma tarefa do canal precisar de GPU — vozes TTS abertas, render WebGL/aquarela, Blender, upscale, interpolação de quadros — ou quando o usuário falar em Colab, Kaggle ou GPU.
---

# GPU no Colab

Funciona em qualquer agente (Claude Code na nuvem ou no PC, Antigravity). Cópia desta skill também fica no
Drive, em `canal-alemao-gpu/skills/colab-gpu/SKILL.md`; a versão do GitHub (`.claude/skills/colab-gpu/`) é a principal.

## Contas e pasta
- Colab com GPU: conta Google **vagner.nog.fernandes**. Kaggle também disponível (servidor MCP só no PC do usuário).
- Pasta de troca no Drive dessa conta: **`canal-alemao-gpu`** (id `1qMUk-f41Imy4RJUACT2ZwYl37Xg0-N9x`),
  montada no Colab como `/content/drive/MyDrive/canal-alemao-gpu`. Resultados em `resultados/<tarefa>/`.
- A outra conta ligada (player.rushroyale) é de outro projeto (Paper Nightmares): não usar para o canal.

## Regras
- **Nunca** pedir no chat o código de login do Google (`4/0Ab…`), token do Kaggle (`KGAT_…`) ou qualquer senha.
  Login só no próprio PC do usuário; chaves só pelo formulário seguro.
- **Uma GPU por vez** na conta: antes de começar, ver se há sessão ativa (`colab usage`) ou perguntar ao usuário
  se o Antigravity está rodando algo.
- **Sempre desligar** a GPU no fim, também quando der erro (`colab stop -s <nome>` ou "Desconectar e excluir
  ambiente"). Não deixar sessão parada gastando cota.
- Código e modelos: só os de licença livre; nada pago sem aprovação com estimativa de custo (regra do projeto).
- Antes de dizer que a GPU "ganhou", medir: mesmo trabalho sem GPU e com GPU, tempos em `resultados.json`.
  Remotion (SVG) é quase todo CPU; a GPU ganha em WebGL, Blender, redes neurais (TTS, upscale, interpolação).

## Caminho A — notebook no Drive (funciona de qualquer lugar, sem senha)
1. Escrever o `.ipynb` com `metadata.accelerator = "GPU"` e enviá-lo para a pasta com o conector do Drive
   (conta vagner.nog.fernandes; `contentMimeType: application/vnd.google.colaboratory`).
2. Primeira célula: `nvidia-smi`, `drive.mount('/content/drive')`, criar `resultados/<tarefa>/`, função
   `cronometrar(nome, cmd, log)` que grava tempo + ok em `resultados.json` e o log em arquivo.
3. Código do projeto: `git clone --depth 1 https://github.com/wagnerpvh2011/canal-alemao` (repositório público).
   Remotion: Node 22 via nodesource, `sed -i '/setBrowserExecutable/d' remotion.config.ts`,
   `npm ci && npx remotion browser ensure`; GPU com `--gl=angle-egl` (alternativa `--gl=vulkan`).
4. Última célula: resumo + "Avise o Claude: rodou" + lembrete de desligar.
5. Mandar ao usuário o link `https://colab.research.google.com/drive/<id>` e os passos: Ambiente de execução →
   Alterar tipo → GPU T4 → Executar tudo. Quando ele disser "rodou", baixar `resultados/` pelo conector.
- Exemplo pronto: `teste_gpu_video.ipynb` na pasta (Remotion e aquarela p5.brush, sem e com GPU).

## Caminho B — `colab` no terminal do PC do usuário (sem clicar nada)
Só quando o agente roda no PC do usuário (ou numa sessão na nuvem ligada ao PC pelo Controle Remoto).
A ferramenta `google-colab-cli` (PyPI) já está instalada e logada no Python 3.12 do Windows.
```
colab usage                                   # saldo e sessões ativas (rodar antes)
colab run --gpu T4 script.py                  # cria, roda e desliga de uma vez (preferir)
colab new --gpu T4 -s nome                    # ou passo a passo: criar (T4, L4, A100, G4, H100)
colab exec --timeout 0 -s nome -f script.py   # rodar (timeout 0: sem corte após 30 s sem saída)
colab download -s nome /caminho/arquivo dest  # baixar resultado
colab stop -s nome                            # desligar SEMPRE
```
GPUs acima da T4 gastam mais unidades: perguntar antes de usar L4/A100/H100.
