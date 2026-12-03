document.addEventListener("DOMContentLoaded", function () {

    fetch("meniu.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("meniu-container").innerHTML = data;
            initSearch?.();
        })
        .catch(error => console.error("Eroare la încărcarea meniului:", error));

    const reteta = JSON.parse(localStorage.getItem("retetaSelectata"));
    if (!reteta) return;

    document.getElementById("reteta-titlu").textContent = reteta.titlu;
    document.getElementById("reteta-img").src = reteta.imagine;

    document.querySelector(".col-stanga").innerHTML =
        reteta.ingredienteStanga.map(i => `<li>${i}</li>`).join("");
    document.querySelector(".col-dreapta").innerHTML =
        reteta.ingredienteDreapta.map(i => `<li>${i}</li>`).join("");

    document.getElementById("preparare").textContent = reteta.preparare;
});
