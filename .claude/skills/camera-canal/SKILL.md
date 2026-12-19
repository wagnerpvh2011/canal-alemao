---
name: camera-canal
description: Estilo de câmera e edição do canal "Du lebst Geschichte" — junta o que funciona da nossa edição estilo Born in Lore (cortes rápidos, punch, chicote, flash, etiquetas) com a direção de cena da skill shot-director (um movimento por plano, planos parados, geografia, escala, direção de tela, momento parado) e as medições da reav. Use ao planejar, montar ou revisar QUALQUER cena/parte/Short do canal no Remotion, antes de escrever o TeilN.tsx.
---

# Câmera e edição do canal

Duas camadas separadas, decididas por plano:
1. **Dentro do plano** (shot-director): enquadramento + no máximo UM movimento selado (começo, fim, velocidade, o que fica parado).
2. **No corte** (nossa edição): a transição de entrada (corte seco, punch, chicote, flash, branco).
Nunca usar o mesmo "pacote" em todas as cenas: a variação é o que dá ritmo.

Ferramentas prontas em `remotion/src/GanchoCine.tsx`: `Move` (movimento selado, nunca mostra borda preta, borrão só em movimento rápido) e `Cut` + `ENTRY` (transição por plano). Exemplo completo: composição `DasslerGanchoMix`.

## 1. Planejar a lista de planos (antes do código)
Uma linha por frase/corte, com estas colunas:

| # | Frase (DE + PT) | Para quê (o que o público aprende/sente) | Tamanho · ângulo | Movimento (tipo, de → para, duração) | Entrada (transição) | Texto/etiqueta |

- Se a coluna "Para quê" fica vazia, o plano sai.
- Cortar ~0,15 s antes da frase (já é a regra do pipeline). A narração pode atravessar o corte (L-cut) para costurar planos.

## 2. Enquadramento (o que o novo trouxe de melhor)
- **Variar o tamanho**: aberto → médio → close; não repetir o mesmo tamanho duas vezes seguidas, exceto quando a repetição É o recurso (ex.: berço 3x no mesmo quadro).
- **Close e detalhe** para emoção e objetos (rosto, mãos, olhos, sapato); **POV** para "você faz" (mãos em primeira pessoa).
- **Geografia antes da ação**: ao entrar num lugar novo, 1 plano que mostra o espaço (pode ser um afastamento que revela o cômodo/cidade) + título de cidade.
- **Escala**: plano aberto de algo grande sempre com uma figura pequena como régua.
- **Direção de tela**: quem vai/avança na história vai da esquerda → direita em toda a sequência; voltar no tempo = direita → esquerda.
- **Quadro 0 é a capa**: primeira imagem composta, nunca preta, branca ou com flash.

## 2b. Zoom sem cortar mal (regra do usuário)
Quanto mais perto a câmera, mais fácil cortar coisas de um jeito estranho. Para todo plano com zoom > 1,2 ou movimento:
- **Onde cortar a pessoa**: close = no peito/ombros; médio = na cintura/coxa; nunca nas juntas (pescoço, cotovelo, joelho, tornozelo, pulso) nem logo acima da cabeça (deixar ar acima da cabeça). Rosto e olhos nunca cortados (exceto close extremo proposital dos olhos).
- **Objetos importantes** (sapato, mapa, carimbo, berço, letreiro) inteiros no quadro ou cortados claramente de propósito; letreiros e textos do cenário nunca cortados no meio da palavra.
- **Etiquetas/setas**: a seta aponta para o alvo **dentro do quadro depois do zoom**; o texto da etiqueta não cobre outro texto (ex.: placa "BERLIN 1936") nem rostos. Se o alvo se mexe, a etiqueta acompanha (colocar dentro do `Move`).
- **Escala dos personagens**: não reaproveitar um tamanho de figura pensado para outro enquadramento (ex.: corredor que era pequeno no plano aberto fica gigante com zoom 1,25). Ajustar `s` da figura para o plano.
- **Sombra/silhuetas grandes**: cabeça da sombra dentro do quadro.
- **Texto na tela (nomes, etiquetas, frases)**: ENTRA rápido (≤ 0,2 s), mas FICA legível pelo menos 0,8 s + 0,15 s por palavra antes do corte. Nome em lápide, placa ou papel pequeno não conta como legível: usar etiqueta grande.
- **Cena reaproveitada de outra parte**: conferir se os textos e animações internas cabem na duração nova (ex.: texto que entrava aos 1,5 s numa cena de 3 s some numa de 1,9 s). Se não couber, refazer a cena curta.
- **Conferir sempre 3 quadros por plano (começo, meio, fim)** em folha de contato antes do render final; é no começo e no fim de um movimento que os cortes estranhos aparecem.
- Personagem de perfil (Figure): antebraço dobrado para FRENTE e nariz no sentido do movimento; senão parece andar/correr de costas.

## 3. Movimento dentro do plano (shot-director, resumido)
Escolher pelo sentimento:
- Normal/informação → **parado** (padrão quando a ação já se move: agulha, corredor, mapa rachando).
- Intimidade/decisão → **aproximação lenta** que para no rosto (zoom 1.00→1.07–1.10).
- Revelar lugar/solidão → **afastamento** (1.45→1.0) que para e segura.
- Curiosidade/"o que tem ali?" → **panorâmica** até o ponto, para, e então a coisa aparece.
- Susto/revelação → **zoom brusco** 0,2 s com borrão, depois parado seco.
- Movimento com **gatilho**: "quando a rachadura termina, aproxima".
- Personagem se move OU câmera se move; os dois juntos só se a câmera acompanha (truck/tracking).
- Texto e etiqueta entram **depois** que o movimento pousa.
- Proibido: zoom contínuo em todos os planos; dois movimentos sem gatilho; movimento sem fim definido.

## 4. Transições no corte (o que a edição antiga tinha de melhor) — com dose
| Transição | Quando usar | Limite |
|---|---|---|
| Corte seco | padrão; dentro do mesmo lugar; entrada do momento parado | — |
| **Punch** (entra 16% maior e assenta em 7 quadros) | cortes no mesmo lugar em trecho rápido (gancho, montagem) | não no plano parado nem nas repetições |
| **Chicote** (whip 700 px + borrão, 6 quadros) | mudança de lugar ou salto no tempo; +1 = avançar na história, −1 = voltar | ~1 a cada 3–4 cortes |
| **Flash branco** curto | só nas revelações (nome, irmão, virada) | 2–3 por parte; nunca no quadro 0 |
| **Tremida** | só com impacto/som de batida (carimbo, rachadura, revelação) | 0,4–0,6 s |
| **Branco longo / rebobinar VHS** | salto grande no tempo (◀◀ ZURÜCK) | 1 por vídeo, no gancho |
| Fusão (dissolve) | passagem de tempo calma (anos passando) | raro |
| Corte de combinação (match cut) | mesma forma/posição em dois tempos (sapato → sapato, rio → rio) | quando existir, vale ouro |
Som: nada de whoosh em cada corte (regra do canal: 2–3 por parte, ganho 0.12).

## 5. Ritmo da sequência
- Gancho: cortes de ~1,1–2,5 s, acelerando até a revelação; capítulos: ~2,5–3,5 s.
- **Um momento parado** (plano fixo, sem punch, música baixa) logo antes da maior revelação de cada parte; segurar um pouco mais do que é confortável.
- Encurtar os planos em direção ao clímax; depois do clímax, um plano mais longo para respirar.
- Interrupção de padrão a cada poucos segundos (corte, zoom, texto ou som), mas alternando o tipo.

## 6. Revisão (antes de entregar, junto com `revisar-video`)
- [ ] Nenhum plano com mais de 1 movimento sem gatilho; nenhum movimento sem fim.
- [ ] Pelo menos 1/3 dos planos parados ou quase parados.
- [ ] Tamanhos variados; sem dois iguais seguidos (salvo repetição proposital).
- [ ] Direção de tela constante na sequência; chicotes no sentido da história.
- [ ] Flashes ≤ 3 e só em revelações; quadro 0 limpo.
- [ ] Momento parado presente antes da revelação.
- [ ] Cada lugar novo tem plano de geografia/título.
- [ ] Folha de contato com começo/meio/fim de cada plano: nada cortado nas juntas, cabeça com ar, objetos e letreiros inteiros, setas no alvo.
- [ ] Medir (opcional, `reav` no mp4 final): duração média dos planos e cortes/min por trecho; comparar com a referência (média 3,0 s; 1,5 s nos primeiros 30 s).
