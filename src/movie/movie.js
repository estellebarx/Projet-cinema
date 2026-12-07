import { fetchOMDb } from '../api.js';

const status = document.querySelector('#status');
const container = document.querySelector('#movie-details');

function formatFrenchDate(dateString) {
  if (!dateString || dateString === 'N/A') {
    return 'Non disponible';
  }
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function renderMovie(movie) {
  document.title = `${movie.Title} - Cinéma du village`;

  const poster = document.createElement('img');
  poster.src = movie.Poster !== 'N/A' ? movie.Poster : '';
  poster.alt = `Affiche du film ${movie.Title}`;

  const info = document.createElement('div');
  info.className = 'movie-info';

  const title = document.createElement('h1');
  title.textContent = movie.Title;

  const genre = document.createElement('p');
  genre.innerHTML = `<strong>Genre :</strong> ${movie.Genre}`;

  const actors = document.createElement('p');
  actors.innerHTML = `<strong>Acteurs :</strong> ${movie.Actors}`;

  const dvd = document.createElement('p');
  dvd.innerHTML = `<strong>Sortie DVD :</strong> ${formatFrenchDate(movie.DVD)}`;

  const plotTitle = document.createElement('h2');
  plotTitle.textContent = 'Résumé';

  const plot = document.createElement('p');
  plot.lang = 'en';
  plot.className = 'movie-plot';
  plot.textContent = movie.Plot;

  info.append(title, genre, actors, dvd, plotTitle, plot);

  if (Array.isArray(movie.Ratings) && movie.Ratings.length > 0) {
    const ratingsTitle = document.createElement('h2');
    ratingsTitle.textContent = 'Notes';

    const ratingsList = document.createElement('ul');
    ratingsList.className = 'ratings-list';

    movie.Ratings.forEach((rating) => {
      const item = document.createElement('li');
      item.textContent = `${rating.Source} : ${rating.Value}`;
      ratingsList.append(item);
    });

    info.append(ratingsTitle, ratingsList);
  }

  container.append(poster, info);
  container.hidden = false;
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const imdbID = params.get('i');

  if (!imdbID) {
    status.textContent = 'Aucun film sélectionné.';
    return;
  }

  status.textContent = 'Chargement des détails…';

  try {
    const movie = await fetchOMDb({ i: imdbID, plot: 'full' });
    status.textContent = '';
    renderMovie(movie);
  } catch (error) {
    console.error(error);
    status.textContent = 'Impossible de charger les détails du film.';
  }
}

init();
