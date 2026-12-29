const $ = (id) => document.getElementById(id);
const espera = $("espera"), estado = $("estado"), avance = $("avance");
const SIN_RED = "No se pudo cargar el juego. Revisá la conexión y probá de nuevo.";

function problema(texto, boton, hacer) {
  $("carga").hidden = true;
  espera.querySelector(".controles").hidden = true;
  const caja = $("problema");
  caja.hidden = false;
  caja.querySelector("p").textContent = texto;
  const b = caja.querySelector("button");
  b.hidden = !boton;
  b.textContent = boton ?? "";
  b.onclick = hacer;
}

function arrancar() {
  $("problema").hidden = true;
  $("carga").hidden = false;
  espera.querySelector(".controles").hidden = false;

  if (typeof Engine === "undefined") {
    problema(SIN_RED, "Reintentar", () => location.reload());
    return;
  }
  const faltan = Engine.getMissingFeatures({ threads: false });
  if (faltan.length) {
    problema("Este navegador no tiene WebGL 2, que el juego necesita para dibujar. Probá con Chrome, Edge o Firefox al día.");
    return;
  }
  const motor = new Engine({
    executable: "motor/salvamento",
    canvas: $("juego"),
    canvasResizePolicy: 2,
    focusCanvas: true,
    onExit: () => location.assign("../"),  // "Salir", en el menú del juego
    onProgress(ya, total) {
      if (!total) return;
      const p = Math.min(100, Math.round((ya / total) * 100));
      avance.value = p;
      estado.textContent = p < 100 ? `Cargando, ${p} %` : "Preparando el faro";
    },
  });
  motor.startGame().then(
    () => {
      espera.classList.add("fuera");
      espera.inert = true;
      $("juego").focus();
    },
    (e) => {
      console.error(e);
      problema(SIN_RED, "Reintentar", () => location.reload());
    },
  );
}

// Sin mouse no se puede jugar: se avisa antes de bajar 16 MB.
if (matchMedia("(any-pointer: fine)").matches) arrancar();
else problema("Salvamento se juega con mouse y teclado. Abrí esta página en una computadora.", "Cargarlo igual", arrancar);
