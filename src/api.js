const API_KEY = "d2a626e1";

export async function fetchOMDb(paramètres) {
  const url = new URL("https://www.omdbapi.com/");
  url.searchParams.set("apikey", API_KEY);
  for (const [key, value] of Object.entries(paramètres)) {
    url.searchParams.set(key, value);
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
  return res.json();
}
