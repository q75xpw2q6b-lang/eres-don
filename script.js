async function cargarFrases() {
  const res = await fetch("frases.json", { cache: "no-store" });
  const frases = await res.json();
  return frases;
}

function elegirAleatoria(frases) {
  const i = Math.floor(Math.random() * frases.length);
  return frases[i];
}

window.addEventListener("DOMContentLoaded", async () => {
  const frases = await cargarFrases();
  document.getElementById("frase").textContent = elegirAleatoria(frases);
});
