import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function Home() {
  return (
    <section className="space-y-6 py-8">
      <p className="font-mono text-sm opacity-70">São Luís, Maranhão, Brasil · Analista de Negócios — Universidade Ceuma (Oxygeni HUB)</p>
      <h1 className="font-serif text-5xl font-bold sm:text-7xl">Alison<br />Pimenta</h1>
      <p className="max-w-md text-lg font-medium">Analista de Negócios & desenvolvedor em formação — dados, IA e front-end.</p>
      <div className="flex flex-wrap gap-3">
        <Button as={Link} to="/projetos">Ver projetos</Button>
        <Button as={Link} to="/contato">Entrar em contato</Button>
      </div>
    </section>
  )
}
