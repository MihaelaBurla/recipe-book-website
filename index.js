document.addEventListener("DOMContentLoaded", function () {

    fetch("meniu.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("meniu-container").innerHTML = data;
            initSearch();
        })
        .catch(error => console.error("Eroare la încărcarea meniului:", error));

  
    const retete = [
        {
            titlu: "Somon cu piure de mazare",
            imagine: "poze/peste.jpg",
            descriere: "Somon fraged cu piure cremos de mazăre, un preparat echilibrat și delicios.",
            ingredienteStanga: ["3 fileuri de somon", "100 ml Creme Cuisine Chef", "1 lingură ulei vegetal", "1 ceapă", "2 căței de usturoi", "300g mazăre verde"],
            ingredienteDreapta: ["100 ml supă", "mentă", "cartofi fierți", "sare, piper", "cimbru uscat", "fistic tocat"],
            preparare: "Încingeți uleiul, adăugați ceapă, usturoi, mazăre, apoi fierbeți, adăugați cartofii, menta, smântâna și mixați. Somonul se prăjește și se rumenește în cuptor."
        },
        {
            titlu: "Pui cu legume",
            imagine: "poze/pui_cu_legume.jpg",
            descriere: "Pui la cuptor cu mix de legume crocante.",
            ingredienteStanga: ["500g piept de pui", "2 morcovi", "1 dovlecel"],
            ingredienteDreapta: ["ardei gras", "ulei", "sare și condimente"],
            preparare: "Se taie legumele și se coc la cuptor împreună cu puiul."
        },
        {
            imagine: "poze/mic_dejun_englezesc.jpg",
            titlu: "Mic dejun englezesc",
            descriere: "Micul dejun englezesc este un festin sățios și reconfortant.",
            link: "afisare.html",
            tip: "Mic-dejun",
            ingredienteStanga: ["2 ouă", "4 felii de bacon", "100g fasole fiartă", "2 roșii", "50g ciuperci"],
            ingredienteDreapta: ["2 felii de pâine prăjită", "unt", "sare", "piper", "ceai negru sau cafea"],
            preparare: "Prăjiți baconul într-o tigaie până devine crocant. În altă tigaie, gătiți ouăle ochiuri. Rumeniți ciupercile și roșiile tăiate în două. Încălziți fasolea. Prăjiți pâinea și ungeți-o cu unt. Serviți totul cald, alături de o cană de ceai negru."
          },
          {
            imagine: "poze/mic_dejun_continental.jpg",
            titlu: "Mic dejun continental",
            descriere: "Un început de zi rafinat, cu croissant crocant, unt fin și cafea aromată.",
            link: "afisare.html",
            tip: "Mic-dejun",
            ingredienteStanga: ["1 croissant proaspăt", "30g unt", "gem de căpșuni"],
            ingredienteDreapta: ["1 iaurt", "fructe proaspete", "cafea sau ceai"],
            preparare: "Încălziți ușor croissantul. Serviți-l cu unt și gem. Acompaniați cu un iaurt simplu și fructe tăiate. Completați masa cu o cafea sau o cană de ceai."
          },
          {
            imagine: "poze/mic_dejun_american.jpg",
            titlu: "Mic dejun american",
            descriere: "O combinație irezistibilă de clătite pufoase, bacon crocant și sirop dulce.",
            link: "afisare.html",
            tip: "Mic-dejun",
            ingredienteStanga: ["3 clătite americane", "2 felii de bacon", "1 ou", "unt"],
            ingredienteDreapta: ["sirop de arțar", "fructe de pădure", "sare", "lapte"],
            preparare: "Gătiți clătitele într-o tigaie cu puțin unt. Prăjiți baconul până devine crocant. Pregătiți oul (ochi sau omletă). Serviți totul cu fructe proaspete și sirop de arțar peste clătite."
          },
          {
            imagine: "poze/peste.jpg",
            titlu: "Somon cu piure de mazare",
            descriere: "Somon fraged cu piure cremos de mazăre.",
            link: "afisare.html",
            tip: "Mancaruri",
            ingredienteStanga: ["3 fileuri de somon", "1 lingură ulei", "100ml Creme Cuisine", "1 ceapă", "2 căței de usturoi", "300g mazăre"],
            ingredienteDreapta: ["100ml supă", "mentă proaspătă", "cartofi fierți", "sare", "piper", "fistic tocat"],
            preparare: "Căliți ceapa și usturoiul în ulei. Adăugați mazărea și supa, fierbeți până se înmoaie. Puneți cartofii, menta și smântâna. Blendați până devine cremos. Prăjiți somonul pe ambele părți și coaceți-l 10 minute la 200°C. Serviți cu piureul de mazăre și fistic."
          },
          {
            imagine: "poze/pui_cu_legume.jpg",
            titlu: "Pui cu legume",
            descriere: "Pui la cuptor cu mix de legume crocante.",
            link: "afisare.html",
            tip: "Mancaruri",
            ingredienteStanga: ["500g piept de pui", "2 morcovi", "1 dovlecel", "1 ardei gras"],
            ingredienteDreapta: ["ulei de măsline", "sare", "piper", "ierburi aromatice"],
            preparare: "Tăiați puiul și legumele cuburi. Asezonați cu sare, piper și ierburi. Stropiți cu ulei și coaceți totul 30 de minute la 180°C, până devin aurii și fragede."
          },
          {
            imagine: "poze/paste_carbonara.jpg",
            titlu: "Paste Carbonara",
            descriere: "Paste cremoase cu pancetta și parmezan.",
            link: "afisare.html",
            tip: "Mancaruri",
            ingredienteStanga: ["200g paste", "100g pancetta", "2 ouă", "30g parmezan"],
            ingredienteDreapta: ["sare", "piper", "ulei de măsline", "usturoi (opțional)"],
            preparare: "Fierbeți pastele. Prăjiți pancetta. Bateți ouăle cu parmezan, sare și piper. Amestecați pastele scurse cu pancetta și apoi cu ouăle cât sunt fierbinți. Serviți imediat."
          },
          {
            imagine: "poze/salata_greceasca.jpg",
            titlu: "Salată Grecească",
            descriere: "Salată proaspătă cu brânză feta și măsline.",
            link: "afisare.html",
            tip: "Salate",
            ingredienteStanga: ["2 roșii", "1 castravete", "1/2 ceapă roșie", "50g brânză feta"],
            ingredienteDreapta: ["măsline kalamata", "ulei de măsline", "oregano", "sare"],
            preparare: "Tăiați legumele în bucăți mari. Adăugați brânza și măslinele. Stropiți cu ulei de măsline, presărați oregano și sare. Serviți rece."
          },
          {
            imagine: "poze/lasagna.png",
            titlu: "Lazania",
            descriere: "O lasagna delicioasă cu brânză și carne tocată.",
            link: "afisare.html",
            tip: "Mancaruri",
            ingredienteStanga: ["foi de lasagna", "300g carne tocată", "1 ceapă", "300ml sos roșu"],
            ingredienteDreapta: ["100g mozzarella", "100g ricotta", "sare", "piper", "ulei"],
            preparare: "Căliți ceapa, adăugați carnea și sosul. Într-o tavă, alternați straturi de foi, carne și brânză. Coaceți la 180°C timp de 30–40 de minute. Lăsați să se răcească 10 minute înainte de servire."
          },
          {
            imagine: "poze/sarmale.jpg",
            titlu: "Sarmale",
            descriere: "Sarmale cu o aromă bogată și un gust cald, ca acasă.",
            link: "afisare.html",
            tip: "Mancaruri",
            ingredienteStanga: ["frunze de varză murată", "500g carne tocată", "100g orez", "1 ceapă"],
            ingredienteDreapta: ["bulion", "sare", "piper", "cimbru", "ulei"],
            preparare: "Amestecați carnea cu ceapa tocată, orezul și condimentele. Înfășurați în frunze de varză. Așezați în oală, adăugați bulion și apă. Fierbeți la foc mic 2-3 ore."
          },
          {
            imagine: "poze/poale_in_brau.jpg",
            titlu: "Poale in Brau",
            descriere: "Plăcinte moldovenești cu brânză dulce.",
            link: "afisare.html",
            tip: "Deserturi",
            ingredienteStanga: ["500g făină", "250ml lapte", "100g zahăr", "25g drojdie", "2 ouă"],
            ingredienteDreapta: ["brânză dulce", "coajă de lămâie", "zahăr vanilat", "sare"],
            preparare: "Frământați un aluat din făină, lapte, drojdie, ouă și zahăr. Lăsați la dospit. Umpleți cu brânză și condimente. Pliați colțurile și coaceți la 180°C până se rumenesc."
          }
    ];

    const container = document.getElementById("retete-container");

    fetch("cartreteta.html")
        .then(response => response.text())
        .then(html => {
            retete.forEach(reteta => {
                let tempDiv = document.createElement("div");
                tempDiv.innerHTML = html;
                let card = tempDiv.querySelector(".card");

                card.querySelector("img").src = reteta.imagine;
                card.querySelector("img").alt = reteta.titlu;
                card.querySelector("h2").innerHTML = <i>${reteta.titlu}</i>;
                card.querySelector("p").textContent = reteta.descriere;

                let link = document.createElement("a");
                link.href = "afisare.html";
                link.appendChild(card);

                link.addEventListener("click", function (event) {
                    event.preventDefault();
                    localStorage.setItem("retetaSelectata", JSON.stringify(reteta));
                    window.location.href = "afisare.html";
                });

                container.appendChild(link);
            });
        })
        .catch(error => console.error("Eroare la încărcarea cartreteta.html:", error));
});