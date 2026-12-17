# drama-recortes

Autor: Daniel · @danielg_49

Una skill de Claude para hacer dramas largos con personajes de papel recortado en 2D, pensados para un canal faceless de YouTube. Tú le cuentas la idea («mi suegra vendió mi casa sin decírmelo») en castellano, Claude escribe el guion en inglés americano y en primera persona, lo pasa a un fichero de escenas y el script lo convierte en un vídeo de 8 a 12 minutos en 1920×1080 a 30 fps, con las bocas moviéndose con la voz, parpadeos, zooms lentos a la cara, flashbacks en blanco y negro y un cliffhanger final para la parte 2. Los personajes llevan borde blanco y sombra como si fueran recortes pegados, el fondo tiene paralaje en los zooms y todo el vídeo lleva textura de papel. Todo se dibuja en código, no necesitas imágenes y no hace falta pagar nada. También sabe montar series por partes, que es lo que más engancha en estos canales.

## Cómo instalarla

En Claude Code, copia la carpeta entera a `~/.claude/skills/drama-recortes/`:

```bash
mkdir -p ~/.claude/skills
cp -r drama-recortes ~/.claude/skills/
```

En la app de Claude, entra en Ajustes, luego Capacidades (o Skills) y sube el zip `skill-drama-recortes.zip` que te has descargado. Ojo, la app necesita poder ejecutar código para renderizar. Si solo quieres que te escriba el guion y el JSON, funciona sin más y el render lo lanzas tú en tu ordenador.

## Qué tienes que instalar

Solo hace falta software gratis. En Mac con Homebrew:

```bash
brew install ffmpeg cairo pkg-config python
pip3 install pycairo numpy pillow kokoro-onnx soundfile
```

En Linux (Debian o Ubuntu):

```bash
sudo apt install ffmpeg python3-cairo python3-numpy python3-pil python3-pip
pip install --break-system-packages kokoro-onnx soundfile
```

La voz es Kokoro y funciona en local. Aparte de las librerías necesitas el modelo (unos 340 MB, no va dentro del zip). Se baja una vez con:

```bash
bash scripts/descargar_kokoro.sh
```

El script lo deja en `~/.cache/kokoro` y comprueba el sha256. La skill también lo busca en la variable `KOKORO_DIR` y en una carpeta `modelos` junto a la skill. Si Kokoro está en otro Python (un venv, por ejemplo), pon su ruta en `RC_KOKORO_PYTHON`. Para subtítulos clavados con tu propia voz puedes instalar faster-whisper (`pip install faster-whisper`), que es opcional. Para saber qué te falta, ejecuta `bash scripts/comprobar.sh`.

## Voces

Por defecto todo el vídeo se narra con `am_michael` a velocidad 1.0. Para cambiarla en todo el vídeo, añade `--voz am_fenrir` o `--voz am_onyx` al comando (otras voces americanas de Kokoro). Si quieres que un personaje suene distinto, pon `"voz": "af_heart"` (o la que quieras) en su ficha del JSON. Con `--motor edge` puedes usar edge-tts como alternativa, pero necesita internet y no es la opción por defecto.

## Cómo pedir un vídeo

Abre Claude con la skill activa y pega algo así:

> Hazme un drama de 9 minutos para mi canal faceless sobre una chica a la que su cuñado le cambia la cerradura de casa de sus abuelos. Primera persona, narración en inglés americano, gancho fuerte y cliffhanger para la parte 2. Renderízalo con la voz por defecto.

Claude te devolverá el guion, el fichero de escenas y el comando de render. Hay más ideas listas para pegar en `ejemplos/prompts.md`. Si prefieres lanzarlo tú:

```bash
python3 scripts/render.py plantillas/muestra.json -o muestra.mp4
python3 scripts/render.py plantillas/episodio.json -o episodio.mp4
python3 scripts/render.py plantillas/serie-parte-1.json -o parte-1.mp4
```

El primero es la muestra de 15 segundos, en inglés con voz, el segundo un episodio corto que enseña todos los escenarios y recursos, y el tercero el arranque de una serie por partes (algo más de un minuto, con gancho, flashback y cliffhanger). Para un corte vertical de TikTok o Shorts, añade `--formato 9:16`. Si prefieres un acabado plano sin efecto papel, añade `--sin-papel`.

## Poner tu propia voz

Hay dos formas. Si grabas un audio por escena, escribe la ruta en el campo `audio` de cada escena (acepta wav, mp3 o m4a). Si grabas todo del tirón, pon la ruta en `audio_global` arriba del todo en el JSON y la skill lo corta por escenas según las palabras de cada una, buscando el silencio más cercano para no partir frases. En los dos casos, el texto del JSON (en inglés) tiene que coincidir con lo que dices. Añade `--whisper` al comando si tienes faster-whisper y quieres que los subtítulos sigan tus palabras al milisegundo.

Sin voz, el vídeo sale en silencio con duraciones estimadas de unas 2,5 palabras por segundo. Es útil para ensayar el ritmo antes de grabar. Con `--sin-voz` lo fuerzas aunque haya internet.

## Cuánto tarda

El render se reparte por escenas entre todos los núcleos. En una máquina de 8 núcleos sin GPU, un episodio de 10 minutos y 36 segundos (70 escenas, 1080p) tardó unos 10 minutos y medio en silencio. Con voz Kokoro súmale unos minutos la primera vez, porque se genera en CPU (después queda en caché). Con 4 núcleos, calcula el doble. La muestra de 15 segundos tarda alrededor de un minuto y medio con voz. Para borradores usa `--escala 0.5`, que va unas cuatro veces más rápido, y `--escenas-solo` para ver solo un trozo.

## Qué hay en la carpeta

`SKILL.md` es lo que lee Claude, con la fórmula de historia, el formato del JSON y las reglas de estilo. En `scripts/` está el render y el comprobador, en `plantillas/` los ejemplos que funcionan tal cual, y en `recursos/fuentes/` las fuentes Liberation con su licencia libre (OFL).

## Límites que conviene saber

Los personajes miran siempre de frente y no andan de verdad, solo entran deslizando. Hay cinco escenarios (salón, dormitorio, cocina, pasillo de hospital y calle de noche). Los personajes están de pie, no sentados. La voz de Kokoro suena natural pero no actúa; la emoción se nota sobre todo en la cara y en el ritmo. El render necesita bastante RAM por proceso (unos 300 a 600 MB), así que con 4 GB usa `--jobs 2`.
