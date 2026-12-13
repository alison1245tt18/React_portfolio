import Card from '../components/Card'
import { useRepos } from '../hooks/useRepos'
import { PERFIL } from '../config'

export default function Projetos() {
  const { repos, loading, error } = useRepos(PERFIL.github)
  if (!PERFIL.github) return <p>Preencha o usuário do GitHub em src/config.js.</p>
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Projetos</h1>
      {loading && <p>Carregando repositórios...</p>}
      {error && <p role="alert">{error}. Tente recarregar a página em alguns minutos.</p>}
      {!loading && !error && repos.length === 0 && <p>Nenhum repositório público ainda.</p>}
      <div className="mb-4">
        <Card etiqueta="Globaltec" titulo="Criação de um novo site institucional">Criação de um novo site do zero, com direção de design front-end definida por mim, desenvolvido com apoio de IA (Claude e Lovable).</Card>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {repos.map((r) => (
          <Card key={r.id} titulo={r.name}>
            <p className="mb-3">{r.description || 'Sem descrição.'}</p>
            <a className="underline" href={r.html_url} target="_blank" rel="noreferrer">Abrir no GitHub</a>
          </Card>
        ))}
      </div>
    </section>
  )
}
