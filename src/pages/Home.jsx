import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { PERFIL } from '../config'

export default function Home() {
  return (
    <section className="space-y-5 py-8">
      <h1 className="text-4xl font-bold sm:text-5xl">Olá, eu sou {PERFIL.nome}.</h1>
      <p className="max-w-prose text-lg">Desenvolvo interfaces com React. Aqui estão meus projetos e um pouco sobre mim.</p>
      <Button as={Link} to="/projetos">Ver projetos</Button>
    </section>
  )
}
