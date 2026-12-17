---
name: revisar-video
description: Revisa um vídeo narrado quadro a quadro contra o roteiro. Para cada cena mostra 3 quadros ao lado da frase narrada naquele momento (alemão + tradução em português) e checa se a imagem combina com o que é dito, se textos estão legíveis/cortados e se há erros visuais. Use antes de entregar cada parte de vídeo do canal alemão, ou quando o usuário pedir para revisar/conferir um vídeo com o roteiro.
---

# Revisar vídeo contra o roteiro

## Quando
- **Sempre antes de entregar** uma parte de vídeo (o usuário não precisa pedir).
- Quando o usuário disser que não entendeu uma cena ou pedir revisão.

## Entradas
- O vídeo final (mp4).
- `lines.txt`: as frases da narração, uma por linha (as mesmas mandadas para o TTS).
- `timing.json`: `{"starts": [...], "durs": [...]}` em segundos.
- `lines_pt.txt`: tradução em português, linha por linha. Se não existir, **criar** antes (o usuário não fala alemão).
- Lista de cenas `shots.json` (`[["nome", início_s], ...]`), tirada da timeline do Remotion. Sem ela, o script detecta os cortes.

## Passos
1. `python3 <skill>/scripts/revisao.py VIDEO --lines lines.txt --timing timing.json --pt lines_pt.txt --shots shots.json --out <pasta>/revisao`
2. Abrir **cada** `revisao-NN.png` com Read e, cena por cena, responder (texto pequeno: conferir num recorte em resolução cheia com ffmpeg crop antes de apontar erro):
   - **Bate com a frase?** A imagem mostra o que está sendo dito naquele segundo? Um espectador que não entende alemão entenderia a ideia só pela imagem?
   - **Texto na tela:** está em alemão correto (sem palavras em inglês/português), legível e sem cortes nas bordas?
   - **Enquadramento:** personagem/objeto principal visível, não cortado, não escondido atrás de outra coisa?
   - **Continuidade:** mesma roupa/cor/personagem que nas cenas vizinhas; época certa.
   - **Fatos:** datas, nomes e lugares na tela batem com a pesquisa.
3. Preencher as colunas "Bate?" (✅ / ⚠️ / ❌) e "Problema / ajuste" no `revisao.md`.
4. Para o usuário: mensagem **curta** só com as cenas ⚠️/❌ (tempo, o que está errado, o que proponho) e enviar o `revisao.md` + as imagens com SendUserFile. Corrigir só depois do ok, a menos que seja erro óbvio (texto cortado, palavra errada).
5. Depois de corrigir, rodar a revisão de novo só nas cenas mudadas.
