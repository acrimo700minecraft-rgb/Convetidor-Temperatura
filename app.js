function convertir() {
  let bt = Number(document.getElementById("bt").value);
  let tt = document.getElementById("tt").value.toUpperCase();
  let tc = document.getElementById("tc").value.toUpperCase();
  let resultado = "";

  if (tt === "C" && tc === "F") {
    resultado = (bt * 1.8) + 32;
  }
  if (tt === "F" && tc === "C") {
    resultado = (bt - 32) * 0.5556;
  }
  if (tt === "C" && tc === "K") {
    resultado = bt + 273.15;
  }
  if (tt === "F" && tc === "K") {
    resultado = (bt - 32) * 0.5556 + 273.15;
  }
  if (tt === "K" && tc === "F") {
    resultado = (bt - 273.15) * 1.8 + 32;
  }
  if (tt === "K" && tc === "C") {
    resultado = bt - 273.15;
  }

  document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

// Registrar Service Worker para que sea PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
