import { fetchOMDb } from '../api.js';

const TRENDING = ['tt15239678', 'tt15398776', 'tt1517268', 'tt4633694',
  'tt0816692', 'tt1375666', 'tt0468569', 'tt0245429'];
const PAGE_SIZE = 4;

const container = document.querySelector('#movies');
const status = document.querySelector('#status');
const button = document.querySelector('#load-more');
let shown = 0;

function renderCard(movie) {
  const card = document.createElement('article');

  const poster = document.createElement('img');
  poster.src = movie.Poster;
  poster.alt = `Affiche du film ${movie.Title}`;

  const title = document.createElement('h2');
  title.textContent = movie.Title;

  const summary = document.createElement('p');
  summary.lang = 'en';
  summary.textContent = movie.Plot;

  const link = document.createElement('a');
  link.href = `movie.html?i=${movie.imdbID}`;
  link.textContent = 'En savoir plus';
  link.setAttribute('aria-label', `En savoir plus sur ${movie.Title}`);

  card.append(poster, title, summary, link);
  container.append(card);
}

async function loadMore() {
  button.disabled = true;
  status.textContent = 'Chargement…';
  try {
    const ids = TRENDING.slice(shown, shown + PAGE_SIZE);
    const movies = await Promise.all(ids.map((id) => fetchOMDb({ i: id })));
    movies.forEach(renderCard);
    shown += ids.length;
    status.textContent = '';
  } catch (error) {
    console.error(error);
    status.textContent = 'Impossible de charger les films. Réessayez.';
  } finally {
    button.disabled = shown >= TRENDING.length;
  }
}

button.addEventListener('click', loadMore);
loadMore();