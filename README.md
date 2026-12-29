# Rocco

Página con los juegos para jugar en el navegador. HTML, CSS y JavaScript sin dependencias; todo lo que se publica está en `sitio/`.

- `./ver.sh`: la abre en http://localhost:8125
- `./actualizar.sh`: exporta Salvamento desde `~/salvamento` (o `$SALVAMENTO`) y copia el motor a `sitio/salvamento/jugar/motor/`. Necesita la plantilla `web_nothreads_release.zip` de Godot 4.8.
- La portada se filma con `~/salvamento/herramientas/portada.sh sitio/salvamento/arte`.

Para sumar un juego: una carpeta en `sitio/` con su ficha y su `jugar/`, y una línea en la lista de `sitio/index.html`.

El botón dice "Seguir en la noche N" leyendo la partida que Godot guarda en IndexedDB (`rocco.js`).

Se publica sola en https://roccoanzisi.github.io/roccojuegos/ con cada push a `main`.
