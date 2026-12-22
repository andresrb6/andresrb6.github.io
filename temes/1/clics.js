/* Botó del gràfic de clics: tots els clics o només els de persones. */
document.querySelectorAll("[data-clics]").forEach(function (bloc) {
  var estats = JSON.parse(bloc.dataset.clics);
  var boto = bloc.querySelector("button");
  boto.hidden = false;
  boto.addEventListener("click", function () {
    var nomesReals = boto.getAttribute("aria-pressed") !== "true";
    var estat = estats[nomesReals ? 1 : 0];
    boto.setAttribute("aria-pressed", nomesReals);
    boto.textContent = estat.boto;
    bloc.classList.toggle("nomes-reals", nomesReals);
    bloc.querySelector("h2, h3").textContent = estat.titol;
    bloc.querySelector("[aria-live] p").textContent = estat.text;
  });
});
