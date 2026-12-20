# Passagem para a conta nova do Claude (20/12/2026)

Cole o bloco de cada canal na **primeira mensagem** da conversa nova daquele canal.
Antes, na conta nova: conectar GitHub e Google Drive em claude.ai/customize/connectors.

---

## 1. Canal alemão (Du lebst Geschichte, nome ainda secreto) — sessão na NUVEM
Abrir uma sessão do Claude Code na nuvem com o repositório `wagnerpvh2011/canal-alemao`,
branch `claude/focused-hawking-yvjp6v`, e colar:

```
Sou o Wagner. Este é o canal alemão "Du lebst Geschichte" (nome ainda secreto: sem nome, @ ou marca d'água).
Leia o CLAUDE.md e rode bash scripts/setup.sh.
Estamos testando a central automatizada (skill central-producao, porteiro scripts/central/portao.py).
Produção em andamento: producao/2026-12-20-ludwig-ii (Short do Ludwig II). O roteiro já foi aprovado (R-761A4D).
A capa está pedida com o código C-5C967D e espera a minha aprovação: me mande a capa
(producao/2026-12-20-ludwig-ii/capa.png) e espere eu digitar "aprovo C-5C967D" ou "ajustes: …".
Depois siga a skill: produção, revisão e entrega (vídeo pelo app; textos e capa na pasta do Drive
"CENTRAL DE AUTOMAÇÃO YT - CLAUDE/Canal Alemão - ADI DASSLER"). Não publique no YouTube.
Responda em português, curto, uma etapa por vez.
```

Ajustes de ambiente na conta nova (a sessão pede sozinha quando precisar):
liberar na rede `wikimedia.org`, `de.wikipedia.org`, `www.youtube.com`, `drive.google.com`.
Depois do teste, pedir para recriar a tarefa agendada da Central.

---

## 2. Lucas Bugou — sessão no PC (pasta `D:\PROJETOS\PLUGINS\Gerador de Vários Estilos`)
Abrir uma conversa nova do Claude Code **nessa pasta** e colar:

```
Sou o Wagner. Esta conversa cuida do canal de YouTube Shorts "Lucas Bugou" (humor 3D, Lucas x Vovó).
Leia só fabrica/canais/lucas-bugou/canal.md e fabrica/canais/lucas-bugou/aprendizados.md,
e veja o estado dos vídeos com: python fabrica.py status (dentro de fabrica/).
Último ponto que eu sei: episódio 2 "cachorro perdido" (Príncipe) com vídeo pronto (~44 s) e capa aprovada,
esperando eu aprovar o vídeo ou pedir mudança de cena.
Regras: o Gemini faz o trabalho pesado (python fabrica.py rodar …) e o Claude só confere, para economizar cota.
A aprovação na fila é um "sim" que EU digito no terminal; não faça isso por mim.
Entrega: capa, título, descrição, tags e comentário fixado em blocos de copiar. Quem publica sou eu.
Responda em português, curto e simples.
```

---

## 3. Tia Cida — sessão no PC (pasta `D:\PROJETOS\IA\Vídeo Influencer\Tia Cida - Nova`)
Abrir uma conversa nova do Claude Code **nessa pasta** e colar:

```
Sou o Wagner. Esta conversa cuida do canal "Dicas da Tia Cida" (dicas de casa e compras; avatar de mulher
brasileira de ~50 anos; voz ElevenLabs "Christine"; fotos de mercado brasileiro sem pessoas, feitas no Google Flow).
Leia os arquivos de regras e anotações desta pasta e a pasta ferramentas/ (montar_v4.py é o montador atual;
prompts_ep01.py tem os prompts das fotos).
Último ponto que eu sei: episódio 1 "12 coisas que eu compro no Atacadão antes do Natal (e 5 que eu passo direto)",
render v4 1080p feito, mas precisava renderizar de novo depois da correção do carimbo "PASSO DIRETO" e do nome do card;
textos de publicação em roteiros/ep01-atacadao/POSTAR/. Confira o estado e me diga o que falta.
Regras: duas falas do avatar nunca seguidas (sempre uma foto entre elas); prefiro opções grátis; sem tentativa e erro.
Responda em português, curto.
```

---

## Guardar cópias (importante)
Lucas Bugou e Tia Cida só existem no PC. Copiar as pastas de regras, scripts e roteiros para o Drive
(`CENTRAL DE AUTOMAÇÃO YT - CLAUDE/<canal>`) ou para um repositório no GitHub, sem `node_modules`, vídeos e áudios.

## Pendente para depois
Modelo único de automação para os 4 canais (porteiro + aprovação no celular + Drive da Central, com o Gemini
fazendo o trabalho pesado como no Lucas Bugou). Canal "Animate": ainda sem informações.
