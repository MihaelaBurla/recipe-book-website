document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const tipSelectat = params.get("tip");
    const termenCautat = params.get("search");

    const container = document.getElementById("retete-container");

    if (tipSelectat) {
        document.querySelector(".separator span").textContent = tipSelectat
            .replace(/-/g, ' ')
            .split(' ')
            .map(cuv => cuv.charAt(0).toUpperCase() + cuv.slice(1).toLowerCase())
            .join(' ');
    } else if (termenCautat) {
        document.querySelector(".separator span").textContent = `"${termenCautat}"`;
    }

    fetch("meniu.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("meniu-container").innerHTML = data;
            initSearch?.();
        })
        .catch(error => console.error("Eroare la încărcarea meniului:", error));
        const retete = [
            {
              titlu: "Mic dejun englezesc",
              tip: "Mic-dejun",
              imagine: "poze/mic_dejun_englezesc.jpg",
              descriere: "Micul dejun englezesc este un festin sățios și reconfortant.",
              link: "afisare.html",
              ingredienteStanga: ["2 ouă", "4 felii de bacon", "100g fasole fiartă", "2 roșii", "50g ciuperci"],
              ingredienteDreapta: ["2 felii de pâine prăjită", "unt", "sare", "piper", "ceai negru sau cafea"],
              preparare: "Prăjiți baconul până devine crocant. Gătiți ouăle ochiuri. Rumeniți ciupercile și roșiile. Încălziți fasolea. Prăjiți pâinea și ungeți cu unt. Serviți cald cu ceai."
            },
            {
              titlu: "Mic dejun continental",
              tip: "Mic-dejun",
              imagine: "poze/mic_dejun_continental.jpg",
              descriere: "Un început de zi rafinat, cu croissant crocant, unt fin și cafea aromată.",
              link: "afisare.html",
              ingredienteStanga: ["1 croissant", "30g unt", "gem de căpșuni"],
              ingredienteDreapta: ["1 iaurt", "fructe proaspete", "cafea sau ceai"],
              preparare: "Încălziți croissantul. Serviți cu unt și gem, iaurt și fructe. Completați cu cafea sau ceai."
            },
            {
              titlu: "Mic dejun american",
              tip: "Mic-dejun",
              imagine: "poze/mic_dejun_american.jpg",
              descriere: "Clătite pufoase, bacon crocant și sirop dulce.",
              link: "afisare.html",
              ingredienteStanga: ["3 clătite americane", "2 felii de bacon", "1 ou", "unt"],
              ingredienteDreapta: ["sirop de arțar", "fructe de pădure", "sare", "lapte"],
              preparare: "Gătiți clătitele cu unt. Prăjiți baconul. Pregătiți oul. Serviți cu fructe și sirop."
            },
            {
              titlu: "Somon cu piure de mazare",
              tip: "Mancaruri",
              imagine: "poze/peste.jpg",
              descriere: "Somon fraged cu piure cremos de mazăre.",
              link: "afisare.html",
              ingredienteStanga: ["3 fileuri de somon", "1 lingură ulei", "100ml Creme Cuisine", "1 ceapă", "2 căței de usturoi", "300g mazăre"],
              ingredienteDreapta: ["100ml supă", "mentă", "cartofi fierți", "sare", "piper", "fistic"],
              preparare: "Căliți ceapa, usturoiul. Adăugați mazărea, apoi cartofii și menta. Faceți piure. Prăjiți și coaceți somonul."
            },
            {
              titlu: "Pui cu legume",
              tip: "Mancaruri",
              imagine: "poze/pui_cu_legume.jpg",
              descriere: "Pui la cuptor cu legume crocante.",
              link: "afisare.html",
              ingredienteStanga: ["500g piept de pui", "2 morcovi", "1 dovlecel", "1 ardei gras"],
              ingredienteDreapta: ["ulei", "sare", "piper", "ierburi aromatice"],
              preparare: "Tăiați totul, asezonați, stropiți cu ulei. Coaceți 30 min la 180°C."
            },
            {
              titlu: "Paste Carbonara",
              tip: "Mancaruri",
              imagine: "poze/paste_carbonara.jpg",
              descriere: "Paste cremoase cu pancetta și parmezan.",
              link: "afisare.html",
              ingredienteStanga: ["200g paste", "100g pancetta", "2 ouă", "30g parmezan"],
              ingredienteDreapta: ["sare", "piper", "ulei", "usturoi (opțional)"],
              preparare: "Fierbeți pastele. Prăjiți pancetta. Amestecați cu ouă și parmezan. Serviți."
            },
            {
              titlu: "Salată Grecească",
              tip: "Salate",
              imagine: "poze/salata_greceasca.jpg",
              descriere: "Salată proaspătă cu brânză feta și măsline.",
              link: "afisare.html",
              ingredienteStanga: ["2 roșii", "1 castravete", "1/2 ceapă", "50g feta"],
              ingredienteDreapta: ["măsline", "ulei", "oregano", "sare"],
              preparare: "Tăiați legumele, adăugați feta și măslinele. Stropiți cu ulei și condimentați."
            },
            {
              titlu: "Lazania",
              tip: "Mancaruri",
              imagine: "poze/lasagna.png",
              descriere: "Lasagna cu brânză și carne tocată.",
              link: "afisare.html",
              ingredienteStanga: ["foi de lasagna", "300g carne", "1 ceapă", "300ml sos roșu"],
              ingredienteDreapta: ["100g mozzarella", "100g ricotta", "sare", "piper"],
              preparare: "Alternați foi, carne și brânză. Coaceți 30–40 min la 180°C."
            },
            {
              titlu: "Sarmale",
              tip: "Mancaruri",
              imagine: "poze/sarmale.jpg",
              descriere: "Sarmale cu aromă bogată și gust cald.",
              link: "afisare.html",
              ingredienteStanga: ["frunze de varză", "500g carne", "100g orez", "1 ceapă"],
              ingredienteDreapta: ["bulion", "sare", "piper", "cimbru", "ulei"],
              preparare: "Amestecați carnea, orezul, condimentele. Înveliți. Fierbeți în bulion 2–3 ore."
            },
            {
              titlu: "Poale în brâu",
              tip: "Deserturi",
              imagine: "poze/poale_in_brau.jpg",
              descriere: "Plăcinte moldovenești cu brânză dulce.",
              link: "afisare.html",
              ingredienteStanga: ["500g făină", "250ml lapte", "100g zahăr", "25g drojdie", "2 ouă"],
              ingredienteDreapta: ["brânză dulce", "coajă de lămâie", "zahăr vanilat", "sare"],
              preparare: "Faceți aluatul, lăsați la dospit. Umpleți cu brânză. Coaceți la 180°C până se rumenesc."
            }
          ];
        

          fetch("cartreteta.html")
          .then(response => response.text())
          .then(html => {
              let filtrate = [];
  
              if (tipSelectat) {
                  filtrate = retete.filter(reteta =>
                      reteta.tip.trim().toLowerCase() === tipSelectat.toLowerCase()
                  );
              } else if (termenCautat) {
                  const cuvant = termenCautat.trim().toLowerCase();
  
                  filtrate = retete.filter(reteta => {
                      const toateValorile = [
                          reteta.titlu,
                          reteta.descriere,
                          reteta.preparare,
                          ...(reteta.ingredienteStanga || []),
                          ...(reteta.ingredienteDreapta || [])
                      ].join(" ").toLowerCase();
  
                      return toateValorile.includes(cuvant);
                  });
              }
  
              
              if (filtrate.length === 0) {
                  container.innerHTML = `<p style="text-align: center; font-size: 1.2em;">Nu s-au găsit rețete pentru căutarea: <strong>${termenCautat || tipSelectat}</strong></p>`;
                  return;
              }
  
              filtrate.forEach(reteta => {
                  let tempDiv = document.createElement("div");
                  tempDiv.innerHTML = html;
                  let card = tempDiv.querySelector(".card");
  
                  card.querySelector("img").src = reteta.imagine;
                  card.querySelector("img").alt = reteta.titlu;
                  card.querySelector("h2").textContent = reteta.titlu;
                  card.querySelector("p").textContent = reteta.descriere;
  
                  let link = document.createElement("a");
                  link.href = reteta.link || "#";
                  link.appendChild(card);
  
                  link.addEventListener("click", function (event) {
                      event.preventDefault();
                      localStorage.setItem("retetaSelectata", JSON.stringify(reteta));
                      window.location.href = reteta.link;
                  });
  
                  container.appendChild(link);
              });
          })
          .catch(error => console.error("Eroare la încărcarea cartreteta.html:", error));
  });