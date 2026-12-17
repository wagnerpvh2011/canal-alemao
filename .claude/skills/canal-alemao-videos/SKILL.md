---
name: canal-alemao-videos
description: Planeja e produz, por etapas aprovadas, os vídeos do canal alemão no estilo "Was wäre, wenn du als … geboren wärst?" (biografia em 2ª pessoa, ilustração 2D, ~11 min + 3 Shorts). Use quando o usuário quiser escolher o próximo tema/personagem, montar o cronograma, ou começar/continuar um vídeo do canal alemão.
---

# Canal alemão: vídeos por etapas

## Regra de conversa (sempre)
- Mensagens **curtas**: só a etapa atual, poucas linhas, termina com **uma** pergunta ou ação clara.
- Uma etapa por vez. Só avança depois do "ok" do usuário.
- Detalhes longos vão para um arquivo (enviado com SendUserFile), não para o chat.
- Responder em português; o conteúdo do vídeo é em alemão.

## Etapa 0: escolher o tema pela demanda real
Nunca escolher só por intuição. Fazer sempre:
1. **Candidatos:** 10–20 personagens/temas ligados a Alemanha, Áustria ou Suíça (históricos ou atuais), com bom gancho e infância com história.
2. **Medir a demanda** (o que mais se busca/lê, não o que está "na moda"):
   - `python3 <skill>/scripts/demanda.py "<título no de.wikipedia>" ...` → visualizações na Wikipedia alemã e inglesa nos últimos 12 meses. Precisa do host wikimedia.org liberado; se não estiver, pedir com update_environment.
   - WebSearch: buscas tipo "<nome> Doku", "<nome> Film", "<nome> Serie" para ver se há filme/série/aniversário recente que aumenta a procura.
   - Se possível, olhar os vídeos mais vistos de canais alemães de história sobre o tema.
3. **Pontuar** cada candidato: demanda (50%), força do gancho (30%), facilidade de animar (20%). Evitar no começo: líderes nazistas (§86a StGB, anúncios limitados), saúde privada de pessoas vivas.
4. Mostrar ao usuário **só o top 5** em uma tabela curta e perguntar qual fazer. Detalhes em arquivo.

## Etapa 1: perguntas ao usuário (antes de pesquisar a fundo)
Fazer com AskUserQuestion (máx. 4 por vez), com opções e uma recomendada. Ver `perguntas.md`.

## Etapas de produção (cada uma termina com aprovação)
1. **Pesquisa**: linha do tempo com fontes + 5 ganchos → usuário escolhe o gancho.
2. **Roteiro** em alemão, em capítulos (~1.400–1.700 palavras para 11 min) → aprovação.
3. **Storyboard**: lista de cenas + folha de contato com uma imagem por cena → aprovação.
4. **Voz**: narração completa → aprovação.
5. **Animação por capítulo** (~2 min cada, Remotion, projeto Remotion em `remotion/` deste repositório) → aprovação de cada capítulo.
6. **Som e final**: música, efeitos, mix (−14 LUFS, estéreo), comparação com a referência pela skill reav → aprovação.
7. **Publicação**: título, descrição, thumbnail, 3 Shorts.

## Regras fixas
- Personagens e desenhos originais; nada de copiar arte, música ou cenas de outros canais.
- Fatos com fonte; pessoas vivas só com fatos públicos.
- Qualquer serviço pago (voz, imagem, vídeo): pedir aprovação com estimativa de custo antes.
