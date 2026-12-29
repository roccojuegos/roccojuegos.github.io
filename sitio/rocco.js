// El video de la portada solo corre si la persona no pidió menos movimiento.
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
for (const v of document.querySelectorAll("video.escena")) {
  const poner = () => (quieto.matches ? v.pause() : v.play().catch(() => {}));
  quieto.addEventListener("change", poner);
  poner();
}

// Godot guarda en IndexedDB. Si ya hay una guardia empezada, el botón lo dice.
const boton = document.querySelector("[data-guardia]");
if (boton) {
  noche().then((n) => { if (n) boton.textContent = `Seguir en la noche ${n}`; });
}

function noche() {
  return new Promise((listo) => {
    const pedido = indexedDB.open("/userfs");
    // Si la base no existe, abrirla la crearía vacía y rompería el guardado del juego.
    pedido.onupgradeneeded = () => pedido.transaction.abort();
    pedido.onerror = () => listo(0);
    pedido.onsuccess = () => {
      const base = pedido.result;
      if (!base.objectStoreNames.contains("FILE_DATA")) { base.close(); return listo(0); }
      const leer = base.transaction("FILE_DATA").objectStore("FILE_DATA").get(boton.dataset.guardia);
      leer.onerror = () => { base.close(); listo(0); };
      leer.onsuccess = () => {
        base.close();
        const datos = leer.result?.contents;
        const m = datos && new TextDecoder().decode(datos).match(/^noche=(\d+)$/m);
        const n = m ? Number(m[1]) : 0;
        listo(n > 0 ? n + 1 : 0);
      };
    };
  });
}
