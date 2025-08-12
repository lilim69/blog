document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  const tarjetas = slider.querySelectorAll(".tarjeta");

  function resaltarCentro() {
    let center = slider.parentElement.offsetWidth / 2;
    let minDist = Infinity;
    let tarjetaCentral = null;

    tarjetas.forEach(t => {
      let rect = t.getBoundingClientRect();
      let dist = Math.abs(rect.left + rect.width / 2 - center);
      if (dist < minDist) {
        minDist = dist;
        tarjetaCentral = t;
      }
    });

    tarjetas.forEach(t => t.classList.remove("active"));
    if (tarjetaCentral) tarjetaCentral.classList.add("active");
  }

  resaltarCentro();
  setInterval(resaltarCentro, 200);
});
