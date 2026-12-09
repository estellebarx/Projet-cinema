const API_KEY = "d2a626e1";

const input = document.getElementById("search-input");
const resultat = document.getElementById("resultat");
const bouton = document.getElementById("load-more");
/*const link = document.getElementById("a");
link.href = `movie.html?i=${movie.imdbID}`; */

let page = 1;
let total = 0;
let timer;

input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const temps = input.value.trim();
    if (temps.length < 3) {
      resultat.innerHTML = "";
      bouton.style.display = "none";
      return;
    }
    page = 1;
    search(temps, 1);
  }, 300);
});

bouton.addEventListener("click", () => {
  page++;
  search(input.value.trim(), page, true);
});

async function search(demande, p, ajout = false) {
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${demande}&page=${p}`;
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);

  if (data.Response === "False") {
    resultat.innerHTML = "<p>Aucun résultat</p>";
    bouton.style.display = "none";
    return;
  }
  total = data.totalResults;
  if (!ajout) resultat.innerHTML = "";

  data.Search.forEach((movie) => {
    const poster = movie.Poster !== "N/A" ? movie.Poster : "";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      ${poster ? `<img src="${poster}" alt="${movie.Title}">` : '<div class="no-poster">Pas de poster</div>'}
      <div class="info">
        <h3>${movie.Title}</h3>
        <a href="movie.html?i=${movie.imdbID}">En savoir plus</a>
      </div>
    `;
    resultat.appendChild(card);
  });

  const shown = (p - 1) * 10 + data.Search.length;
  bouton.style.display = shown < total ? "block" : "none";
}
