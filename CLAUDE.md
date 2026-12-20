# Canal alemão: "Was wäre, wenn du als … geboren wärst?"

Canal do YouTube em alemão com biografias em 2ª pessoa ("du"), ilustração 2D animada no Remotion,
no estilo visual de canais tipo "Born in Lore" (só o estilo; personagens, arte e música são nossos).

## Como conversar com o usuário (importante)
- Responder em **português**, mensagens **curtas**, **uma etapa por vez**, terminar com **uma** pergunta clara.
- Só avançar depois do "ok". Detalhes longos vão em arquivo enviado com SendUserFile, não no chat.
- Usar a skill `canal-alemao-videos` para o fluxo, **`camera-canal`** para planejar câmera e transições de cada cena (junta shot-director + nossa edição; `shot-director` fica como dicionário de movimentos) `revisar-video` antes de entregar cada parte, e `reav` para destrinchar vídeos de referência (usar arquivo local; o YouTube bloqueia download aqui).

## Preparar o container (sempre no início de uma sessão nova)
```
bash scripts/setup.sh        # npm ci no remotion/, piper-tts, numpy/scipy/pillow, baixa a voz de-thorsten-low
```
Chromium do Remotion: `remotion/remotion.config.ts` aponta para o headless shell em /opt/pw-browsers.

## Estrutura
- `remotion/src/` — Video.tsx (Cam, useT, usePop, useIn, Polaroid, Watermark…), art.tsx (personagens: Adult who=
  mother|father|adi|rudolf|christoph|kaethe|friedl|owens|runner|gi, outfit=shirt|apron|baker|soldier|suit|athlete|gi; Kid; Tag, Stamp, Bubble, Place),
  sets.tsx / sets2.tsx / sets3.tsx / sets4.tsx (cenários), Teil1–3.tsx (partes do Dassler), Root.tsx (composições).
- `videos/dassler/` — briefing.md, pesquisa.md (com fontes; lendas marcadas ⚠️), roteiro.md (alemão + PT),
  pN/tts (lines.txt, lines_pt.txt, timing.json), pN/shots.json, pN/music (lib.py + score), pN/revisao/revisao.md.
- `scripts/` — setup.sh, tts.py (narração), mix.sh (mix + mux).
- `cronograma_canal_alemao.md` — lista de próximos personagens.
- Áudio/vídeo (*.wav, *.mp4) não vão para o git; são gerados de novo pelos scripts.

## Pipeline de uma parte (funcionou nas Partes 1 e 2)
1. Frases em `videos/<tema>/pN/tts/lines.txt` (números por extenso!) + tradução em lines_pt.txt.
2. `python3 scripts/tts.py videos/<tema>/pN/tts --first 4.2` → l*.wav, timing.json, voice_timed.wav (4,2 s = cartão do capítulo).
3. `remotion/src/TeilN.tsx` com cenas cortadas ~0,15 s antes de cada frase; registrar em Root.tsx.
4. Rascunho: `cd remotion && npx remotion render DasslerTeilN out/pN_draft.mp4 --concurrency=4 --scale=0.5`, folha de contato, corrigir.
   Still: `npx remotion still DasslerTeilN x.png --frame=N --scale=0.5`.
5. Render final: `npx remotion render DasslerTeilN out/dassler_pN_mudo.mp4 --concurrency=4` (~3–4 min; rodar em background).
6. Trilha original: `pN/music/scoreN.py` (piano sintetizado + efeitos, TOTAL em lib.py) → music.wav, sfx.wav.
7. `scripts/mix.sh videos/dassler/pN <TOTAL> remotion/out/dassler_pN_mudo.mp4 videos/dassler/dassler_parteN.mp4` (−14 LUFS).
8. Revisão: `python3 .claude/skills/revisar-video/scripts/revisao.py <mp4> --lines … --timing … --pt … --shots pN/shots.json --out pN/revisao`,
   julgar cada cena, corrigir, conferir stills, entregar com mensagem curta.

## Status do projeto Adi Dassler (dezembro 2026)
- Formato: vídeo longo + 3 Shorts. Tom equilibrado. "du" = Adi Dassler; foco na briga com o irmão Rudolf (Adidas × Puma).
- Voz: Piper grátis (thorsten-low) por enquanto; decidir troca antes de publicar. ElevenLabs não está autorizado nesta conta.
- Música sintetizada grátis. Sem prazo. Gancho de abertura: opção 1 (já usado na Parte 1).
- Roteiro atual ~8 min (~1.086 palavras). **Pendente:** o usuário ainda não respondeu se estende para ~11 min.
- Parte 1 (gancho + Kapitel I "Die Waschküche", 95,8 s): pronta e aprovada.
- Parte 2 (Kapitel II "Gebrüder Dassler", 88,3 s): pronta e aprovada.
- Parte 3 (Kapitel III "Der Riss", 96,3 s): pronta no estilo antigo.
- **Mudança de estilo (aprovada):** ritmo e linguagem visual da referência (Born in Lore): frases curtas, cortes de ~1,5 s no gancho e ~3 s depois, close/POV/silhueta, etiquetas com seta, título de cidade, contorno tracejado, rebobinar VHS e trilha com batida. Modelo: `remotion/src/Gancho3.tsx` (composição DasslerGanchoTeste2) e `videos/dassler/estilo_referencia.md`. As Partes 1–3 serão refeitas nesse estilo a partir de `roteiro_v2.md`.
- Narração rápida: `tts.py … --speed 0.98 --gap 0.22`; música mais alta: `MUSVOL=0.34 scripts/mix.sh …`.
- Som de transição: a referência quase não usa whoosh (medido: só ~14% dos cortes têm algum ruído). Nada de whoosh em cada corte; no máximo 2–3 por parte, bem baixos (ganho 0.12).
- roteiro_v2.md aprovado. **Parte 1 v2** (gancho + Kapitel I, 103,2 s): `remotion/src/Teil1v2.tsx` (composição DasslerV2Teil1), áudio em `videos/dassler/v2/p1/full` (gancho + kap1 juntos), mix `MUSVOL=0.3`; aprovada (com mapa, costura, pés, corredor e som corrigidos).
- **Parte 2 v2** (Kapitel II, 74,9 s): `Teil2v2.tsx` (DasslerV2Teil2), áudio `videos/dassler/v2/p2`; mapas reais em `maps.tsx` (Natural Earth via world-atlas + d3-geo); peças melhores em `fx2.tsx` (Figure correndo/andando, RunFeet, Stitching, OldTownMap). Aprovada.
- **Parte 3 v2** (Kapitel III + pausa no meio com pedido de comentário/inscrição, 93,2 s): `Teil3v2.tsx` (DasslerV2Teil3), áudio `videos/dassler/v2/p3`. Aprovada.
- **Parte 4 v2** (Kapitel IV "Zwei Ufer", 51,1 s): `Teil4v2.tsx` (DasslerV2Teil4), áudio `videos/dassler/v2/p4`. Aprovada. Marcas: só as palavras "adidas"/"PUMA" em fonte comum, sem logos.
- **Parte 5 v2** (Kapitel V "Die Stadt der zwei Schuhe", 71,7 s): `Teil5v2.tsx` (DasslerV2Teil5), áudio `videos/dassler/v2/p5`. Aprovada. Obs.: figurantes reaproveitam o rosto do Christoph (falta um personagem genérico novo).
- **Parte 6 v2** (Kapitel VI + Final com resumo e pergunta, 72,8 s): `Teil6v2.tsx` (DasslerV2Teil6), áudio `videos/dassler/v2/p6`. Frase final trocada para "Aber mit deinem eigenen Bruder hast du nie wieder Frieden geschlossen" (eco do gancho; a do rio não era literal). Aprovada.
- **Vídeo completo v2** (7:25, −14 LUFS): montado com `python3 scripts/montar_curto.py` (corta cartões de capítulo para ~1,7 s e o rabo das partes para 0,8 s; título por cima da última cena do gancho). Revisão completa em `videos/dassler/revisao_completa.md`; correções aplicadas (carimbos com textura de tinta via `InkStamp` em art.tsx, FESTGENOMMEN/NIE BEWIESEN reposicionados, textos cortados, bordas pretas). Enviado, **aguardando aprovação**.
- **Identidade visual escolhida:** nome **Du lebst Geschichte** ("Você vive a História"), @dulebstgeschichte (livre em 19/12/2026), estilo modelo 4 (arquivo/dossiê: papel velho #e9dcc0, carimbo #c8262c, azul tinta #2c3e5c, sépia #6b5536, tinta #1f1a1d; Lora Bold itálico + Oswald; polaroids e carimbos). Prancha: `videos/identidade/identidade_final.png` (composição Identidade4). vidIQ: o usuário assina; conector oficial existe no claude.ai (ainda não conectado).
- **Padrão de câmera aprovado (19/12/2026):** abertura "mistura" `DasslerGanchoMix` (`remotion/src/GanchoCine.tsx`: `Move` + `Cut`/`ENTRY`), regras na skill `camera-canal`. Figure (fx2.tsx) corrigido: antebraço para frente + nariz (antes parecia correr de costas) — as partes v2 já renderizadas ainda têm o boneco antigo até um novo render.
- **Dassler v3 (em etapas, 20/12/2026):** abertura-resumo aprovada (`GanchoV3.tsx`, DasslerV3Gancho, 38,7 s, áudio `videos/dassler/v3/gancho`). Capítulos refeitos com `ChapterV3` em `remotion/src/v3.tsx` (cenas v2 + FxCalm + ENTRY/MOVES + PopSpeed 1.8 + cartão de 1,2 s no estilo do canal); áudio v3/pN = v2 deslocado 2,9 s (cartão mais curto). Kapitel I (DasslerV3Teil1, 72,3 s) enviado, aguardando aprovação. Roteiro PT: `videos/dassler/v3/roteiro_v3_pt.md`.
- Próximo: 3 Shorts; antes de publicar decidir a voz (Piper é o ponto mais fraco), título, descrição e thumbnail.
- Os MP4 das Partes 1 e 2 foram enviados ao usuário na sessão antiga; para tê-los aqui, renderizar de novo (passos 2, 5–7).

## Central automatizada (teste iniciado em 20/12/2026)
- Skill `central-producao`: tema inédito → roteiro (usuário digita "aprovo") → capa (usuário digita "aprovo"; código só por baixo) → produção → revisão → entrega. Sem publicar no YouTube.
- Porteiro: `scripts/central/portao.py` (estado em `producao/<id>/estado.json`, no git; código = hash do arquivo). Testes: `python3 scripts/central/test_portao.py`.
- Canal: `canais/canal-alemao/config.json` (nome ainda secreto: sem nome/@/marca d'água) e `temas.md`. 1º teste: formato Short.
- **1º teste concluído e APROVADO pelo usuário (20/12/2026):** Short Ludwig II (58,8 s, 1080×1920), `remotion/src/ShortLudwig.tsx` (composição ShortLudwig, `Move`/`Cut` verticais), produção em `producao/2026-12-20-ludwig-ii/` (tts, music/score.py, revisao, entrega.md). Drive: pasta `2026-12-20-ludwig-ii` dentro do canal. Aprovação agora é só "aprovo" digitado pelo usuário (código fica por baixo).
- Drive: `CENTRAL DE AUTOMAÇÃO YT - CLAUDE/` com uma pasta por canal (Canal Alemão - ADI DASSLER, Lucas Bugou, Tia Cida, Animate). Vídeo não vai pelo conector do Drive (só textos e capa).
- **Pendente (adiado pelo usuário):** modelo único para os 4 canais. O Lucas Bugou já tem automação própria no PC (`D:\PROJETOS\PLUGINS\Gerador de Vários Estilos\fabrica`, Gemini faz o pesado, trava "sim" no terminal); Tia Cida = dicas de casa, avatar + fotos do Google Flow + ElevenLabs, montagem Python no PC. Cota semanal do Claude é a maior preocupação do usuário.

## Regras fixas
- **Revisão sempre em português:** cada etapa é entregue ao usuário com a narração em PT (`python3 scripts/tts_pt.py <pasta tts>` → voice_pt.wav, voz Piper pt-br-edresson-low, encaixada no tempo da frase alemã; mix com `VOICE=../tts/voice_pt.wav MIXOUT=mix_pt.wav scripts/mix.sh …`). Os cortes continuam medidos pela voz ALEMÃ; o alemão só entra no render final. A voz final (alemã) ainda não foi decidida: Piper grátis por enquanto; serviço pago só com custo aprovado.
- Todo texto em alemão mostrado ao usuário vem com tradução em português. Antes de sugerir nome de canal/@, pesquisar no YouTube se já existe (`curl youtube.com/@handle` + busca de canais) e mostrar o resultado.
- Identidade visual do CANAL (logo, banner, avatar, molde de thumbnail, cartões) é independente de qualquer episódio: nunca usar personagens, nomes, datas ou tema de um vídeo específico (ex.: Dassler). Usar só símbolos do canal (silhueta "DU", vidas de várias épocas).
- Sem símbolos nazistas; NSDAP só mencionado de leve. Sem anéis olímpicos (usar faixa "BERLIN 1936").
- Lendas (frase do bunker, denúncia, mala do Owens, travas de Berna) contadas como "man sagt / man erzählt sich".
- Jesse Owens retratado com respeito, como atleta de cartoon genérico.
- Personagens e desenhos originais; nada de copiar arte, música ou cenas de outros canais.
- Qualquer serviço pago (voz, imagem, vídeo): pedir aprovação com estimativa de custo antes.
- Nunca pedir senha ou chave no chat; chaves só pelo formulário seguro (request_credential).
