const BASE_URL = 'https://api.github.com'

export async function getRepos(usuario, signal) {
  const res = await fetch(`${BASE_URL}/users/${usuario}/repos?sort=updated&per_page=6`, { signal })
  if (!res.ok) throw new Error(`Erro ${res.status} ao buscar repositórios`)
  return res.json()
}
