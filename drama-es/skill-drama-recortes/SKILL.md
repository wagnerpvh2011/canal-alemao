---
name: drama-recortes
description: Crea dramas largos (8 a 12 minutos) narrados en inglés americano y en primera persona, con personajes planos 2D de papel recortado animados, para un canal faceless de YouTube. Úsala cuando el usuario pida una historia dramática de familia, pareja o vecinos en vídeo, o una serie por partes (parte 1, parte 2…), con voz Kokoro, subtítulos y cliffhanger.
---

# drama-recortes

Autor: Daniel · @danielg_49

Esta skill convierte una idea en un vídeo 16:9 a 1920×1080 y 30 fps con personajes de recorte dibujados en código (pycairo), habitaciones con papel pintado y ciudad por la ventana, boca sincronizada con la voz y subtítulos cortos. Todo es gratis y local: Python, pycairo, numpy, Pillow y ffmpeg. También saca cortes verticales 9:16 del mismo guion.

Por defecto el vídeo tiene aspecto de papel recortado: cada personaje lleva un borde blanco de recorte y una sombra suave, como si estuviera pegado sobre el fondo, el fondo se mueve un poco menos que los personajes en los zooms (paralaje) y todo el fotograma lleva una textura de papel fija. No hace falta ninguna imagen ni ninguna API de pago, porque personajes y escenarios se dibujan en código. Si el usuario prefiere un acabado plano, añade `--sin-papel` al render o `"papel": false` en el JSON.

## Pasos que sigues siempre

1. **Idea.** Si el usuario solo da un tema («mi cuñado se quedó con la herencia»), tú inventas protagonista, antagonista y el motivo del conflicto. Pregunta solo lo imprescindible (duración, si quiere voz propia).
2. **Guion.** Escribe la narración y los diálogos en inglés americano, en primera persona, como lo contaría alguien joven en un directo (tipo «mother-in-law vs daughter-in-law»): frases cortas, unas 2,5 palabras por segundo a velocidad 1.0, nada de tono de redacción. Escribe los años y las cifras en palabras («three hundred dollars», «twenty twenty-six»), porque la voz las lee mejor así. Sigue la fórmula de abajo. Con el usuario habla en castellano, pero todo lo que sale en el vídeo va en inglés.
3. **Escenas.** Pasa el guion a un fichero JSON (formato más abajo) y guárdalo en la carpeta de trabajo del usuario. Parte la narración en escenas de 5 a 10 segundos de voz (dos o tres líneas por escena como mucho). Si el render avisa de que una escena pasa de 16 segundos, pártela en dos con otro plano antes de entregar. Para 8-12 minutos salen entre 60 y 100 escenas.
4. **Comprobar.** Ejecuta `bash scripts/comprobar.sh` la primera vez. Dice qué falta instalar.
5. **Prueba rápida.** Antes del render completo, saca un fotograma con `python3 scripts/render.py escenas.json --sin-voz --foto 3:4 --foto-salida prueba.png` y míralo. Si algo queda raro (personaje fuera de plano, color feo), corrígelo en el JSON.
6. **Voz.** Por defecto se usa Kokoro con la voz `am_michael` a velocidad 1.0, en local (`bash scripts/descargar_kokoro.sh` baja el modelo, unos 340 MB; `comprobar.sh` dice si está). Para otra voz, `--voz am_fenrir` o `--voz am_onyx`; un personaje concreto puede llevar su `voz` en el JSON. Si el usuario trae su audio, mira «Voz propia» más abajo. Sin voz (`--sin-voz`) se renderiza en silencio con unas 2,5 palabras por segundo.
7. **Render.** `python3 scripts/render.py escenas.json -o video.mp4`. Renderiza las escenas en paralelo, una por núcleo. Para el corte vertical añade `--formato 9:16`.
8. **Entrega.** Dile al usuario dónde está el mp4, cuánto dura y sugiérele título, miniatura (la cara del protagonista con la emoción más fuerte) y el gancho de la parte 2.

## Fórmula de historia

Una historia de 8 a 12 minutos necesita unas 1.300 a 1.800 palabras de narración más los diálogos. Se construye en cuatro bloques.

**Gancho (primeros 15 segundos).** Abre con el momento más escandaloso, ya consumado y dicho en una frase: «Mi suegra vendió mi casa sin decírmelo». Después, sin explicar nada, salta a «Para entender cómo llegamos ahí, tengo que contarte lo que pasó tres semanas antes». El espectador tiene que querer saber el porqué.

**Escalada (60 % del vídeo).** Cada capítulo sube un peldaño: una pista pequeña, una mentira, una discusión, una prueba que no cuadra. Cada escena termina con algo que obligue a seguir (una frase rara, una puerta que se cierra). Mete un flashback en blanco y negro cuando el narrador recuerde algo que cambia lo que sabemos.

**Giro (80 % del vídeo).** Algo que da la vuelta a lo que creía el espectador: quien parecía el malo tenía un motivo, o quien parecía de fiar llevaba mintiendo desde el principio. Que sea un dato concreto (una carta, una firma, un audio), no una sensación.

**Cliffhanger (último minuto).** Cierra con una puerta abierta y una pregunta clara, y deja la solución para la parte 2. Termina con una tarjeta negra: «Continuará…» y una línea que diga dónde está la parte 2.

Reglas de voz del narrador: primera persona, pasado, algún comentario a cámara de vez en cuando («y aquí viene lo bueno»), una emoción por línea. Los diálogos son cortos, de una o dos frases. Evita la prosa redactada, las listas de tres adjetivos y los finales moralizantes.

## Series por partes

Lo que mejor funciona en estos canales es una misma historia contada en varias partes de 8 a 12 minutos, publicadas cada dos días. Si el usuario pide una serie:

1. Antes de escribir, apunta en un `serie.md` el arco completo en pocas líneas: qué pasa en cada parte y con qué cliffhanger acaba cada una. Hazlo para todas las partes aunque el usuario solo te pida la primera (si no dice cuántas, propón entre 4 y 6). Así las partes no se contradicen y el cliffhanger de cada una ya apunta a la siguiente.
2. Cada parte es un JSON distinto (`parte-1.json`, `parte-2.json`…) con las mismas fichas de personajes copiadas tal cual, para que nadie cambie de pelo ni de ropa entre partes.
3. Desde la parte 2, los primeros 20 segundos son un resumen rápido de lo anterior («Last time, I found out…») y enseguida el gancho nuevo.
4. Cada parte termina con su propio cliffhanger y la tarjeta «To be continued…». La última parte cierra la historia sin moraleja.
5. Títulos con el mismo arranque y un subtítulo que cambia, por ejemplo «He Sold My Dad's Guitar (Part 3) – The Ad Was Hers». Para la miniatura propón dos o tres palabras en mayúsculas con una en rojo («GET OUT.», «WHO ARE YOU?») y la cara del protagonista con la emoción más fuerte.

`plantillas/serie-parte-1.json` es un arranque de serie de algo más de un minuto (gancho, flashback, capítulos y cliffhanger) que sirve de modelo.

## Formato del fichero de escenas

Es un JSON con el título, la voz, las fichas de personajes y la lista de escenas.

Campos de nivel superior: `titulo`, `formato` («16:9» o «9:16»), `voz`, `personajes`, `escenas`, y opcionalmente `audio_global` (ruta a un único audio con toda la narración) y `papel` (false para quitar el aspecto de papel recortado).

`voz`: `motor` («kokoro» por defecto; «edge» y «piper» son opcionales), `voz` (por defecto `am_michael`, la usan el narrador y todos los personajes) y `velocidad` (1.0). Con piper hace falta `modelo_piper`.

Ficha de personaje: `voz` (opcional, otra voz americana de Kokoro como `am_fenrir`, `am_onyx` o `af_heart`; si no la pones habla con la voz por defecto), `genero` (solo lo usa el motor edge), `piel` (clara, media, tostada, morena, oscura o un color `#rrggbb`), `pelo`, `peinado` (corto, flequillo, largo, raya, mono, rizado, calvo), `ropa`, `pantalon`, `zapatos`, `ojos`, `detalle` (color del cinturón y del cuello), `manga` (corta o larga), `falda` (true/false), `gafas`, `barba`, `bigote`, `pestanas` (true/false), `altura` y `complexion` (1.0 es lo normal).

Escena normal: `escenario` (salon, dormitorio, cocina, hospital o calle), `hora` (dia, tarde o noche), `flashback` (true para blanco y negro con grano), `transicion` («corte» por defecto, «fundido» o «negro_final»), `narra` (id del personaje cuya boca se mueve cuando habla el narrador, normalmente el protagonista), `duracion_min`, `audio` (voz propia de esa escena), `personajes` y `lineas`.

Personaje dentro de una escena: `id`, `pos` (izq, centro, der, izq2, der2 o un número de 0 a 1), `entra` («izq» o «der» para que entre deslizando), `sale`, `expresion` inicial, `pose` (abajo, gesto, cadera, senalar, manos_cara, cruzados) y `escala` (1.15 por defecto).

Línea: `quien` («narrador» o el id de un personaje), `texto`, `emocion` (neutra, serio, feliz, triste, llorando, enfadado, sorpresa, miedo, preocupado), `plano` (general, medio o cara; si no lo pones, el narrador va en general, los diálogos en medio y las emociones fuertes en cara), `reacciones` (por ejemplo `{"lucia": "miedo"}` para que otro personaje reaccione) y `pausa` (segundos de silencio después).

Tarjeta de capítulo: `{"tipo": "capitulo", "texto": "Capítulo 2", "subtexto": "Dos días después"}`; admite `duracion` y también `lineas` si quieres narrar sobre negro.

Ejemplo completo (funciona tal cual, está en `plantillas/muestra.json`):

```json
{
  "_autor": "Daniel · @danielg_49",
  "titulo": "My mother-in-law sold my house without telling me (sample)",
  "formato": "16:9",
  "voz": { "motor": "kokoro", "voz": "am_michael", "velocidad": 1.0 },
  "personajes": {
    "emily": { "piel": "media", "pelo": "#5a2e22", "peinado": "largo", "ropa": "#c2506b", "falda": true, "ojos": "#3b7ea1", "pestanas": true },
    "carol": { "piel": "clara", "pelo": "#b9b2b8", "peinado": "mono", "ropa": "#4f7f6e", "manga": "larga", "pantalon": "#3a3f55", "gafas": true, "ojos": "#6b4a2a" }
  },
  "escenas": [
    {
      "escenario": "salon", "hora": "tarde", "narra": "emily",
      "personajes": [
        { "id": "emily", "pos": "izq", "entra": "izq", "expresion": "triste" },
        { "id": "carol", "pos": "der", "expresion": "serio", "pose": "cadera" }
      ],
      "lineas": [
        { "quien": "narrador", "texto": "My mother-in-law sold my house without telling me.", "emocion": "triste", "plano": "general" },
        { "quien": "carol", "texto": "It was best for everyone, Emily. You will see.", "emocion": "feliz", "plano": "medio" },
        { "quien": "emily", "texto": "You did what?", "emocion": "sorpresa", "plano": "cara" },
        { "quien": "carol", "texto": "Sign here, and stop asking questions.", "emocion": "enfadado", "plano": "cara", "reacciones": { "emily": "miedo" } }
      ]
    },
    { "tipo": "capitulo", "texto": "To be continued…", "subtexto": "Part two is already on the channel", "duracion": 3.2 }
  ]
}
```

`plantillas/episodio.json` es un ejemplo más largo con calle de noche, cocina, flashback, hospital, dormitorio y tarjetas de capítulo.

## Reglas de estilo que hay que respetar en cada vídeo

**Paleta.** Interiores cálidos de día y de tarde (paredes terracota, mostaza o rosa empolvado, suelo de madera). De noche todo vira a morados y azules, con las lámparas encendidas en amarillo. No uses colores de ropa que se confundan con el fondo: la ropa del protagonista tiene que destacar contra la pared. Cada personaje tiene una ropa y un color de pelo distintos de los demás, y los tonos de piel se reparten (no todos «clara»).

**Tipografía.** Subtítulo corto abajo en blanco, cursiva y negrita, con contorno oscuro y sombra, de 3 a 6 palabras. Las tarjetas de capítulo van sobre negro con serif cursiva («Chapter two», «Three weeks earlier», «To be continued…»). Todo el texto en pantalla va en inglés (subtítulos, tarjetas de capítulo, títulos).

**Ritmo.** Gancho en los primeros 15 segundos. Cambio de plano cada 5 a 10 segundos (se consigue con escenas cortas y alternando `plano`). Zoom a la cara solo en los momentos fuertes. Un capítulo nuevo cada 60 a 90 segundos, con tarjeta negra. Flashbacks en blanco y negro para recuerdos. Cliffhanger al final.

**Movimiento.** Nada brusco. El motor ya hace parpadeo, respiración, balanceo de cabeza, gestos del brazo al hablar y push-in lentos; no pidas cambios de plano rápidos seguidos.

**Personajes.** Entre 2 y 3 por escena como máximo. Pon `entra` al primero que aparece en una escena nueva. Usa `reacciones` para que quien escucha no se quede inmóvil con la misma cara.

## Voz propia

Si el usuario graba su voz, puede darte un audio por escena (campo `audio` en cada escena) o un único fichero para todo el vídeo (`audio_global`). En ese caso el texto del JSON (en inglés) tiene que ser lo que dice en la grabación. El audio único se reparte entre las escenas según el número de palabras y se ajusta al silencio más cercano. Con `--whisper` (y faster-whisper instalado) los subtítulos se afinan con los tiempos reales de cada palabra; sin él se reparten por longitud.

## Comandos útiles

```bash
python3 scripts/render.py escenas.json -o video.mp4                 # vídeo completo
python3 scripts/render.py escenas.json --formato 9:16 -o corte.mp4  # corte vertical
python3 scripts/render.py escenas.json --escala 0.5 --sin-voz -o prueba.mp4   # borrador rápido
python3 scripts/render.py escenas.json --escenas-solo 4,5 -o trozo.mp4        # solo unas escenas
python3 scripts/render.py escenas.json --foto 3:4 --foto-salida f.png         # un fotograma (escena 3, segundo 4)
python3 scripts/render.py escenas.json --sin-papel -o plano.mp4               # sin borde de recorte ni textura
```

Las voces generadas se guardan en `.cache_voz/`, así que repetir un render no vuelve a generarlas. `--motor edge` usa edge-tts (opcional, necesita internet) y `--estricto` hace que el render pare si falla la voz en vez de seguir en silencio.

## Si algo falla

El render avisa en castellano de los errores del guion (personaje que no sale en la escena, escenario inexistente, emoción desconocida). Si falta Kokoro o su modelo, avisa con el comando exacto y sigue en silencio con duraciones estimadas (con `--estricto` se detiene). Si Kokoro está en otro Python (un venv), apunta `RC_KOKORO_PYTHON` a ese intérprete. Si ffmpeg o pycairo no están, `scripts/comprobar.sh` indica el comando exacto para instalarlos.
