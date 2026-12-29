#!/bin/sh
# Exporta Salvamento para web y lo copia al sitio.
cd "$(dirname "$0")" || exit 1
J=${SALVAMENTO:-$HOME/salvamento}
M=sitio/salvamento/jugar/motor
"$J/herramientas/exportar_web.sh" || exit 1
rm -rf "$M" && mkdir -p "$M"
cp "$J"/build/web/salvamento.js "$J"/build/web/salvamento.wasm "$J"/build/web/salvamento.pck "$J"/build/web/salvamento.*worklet.js "$M"/
du -sh sitio
