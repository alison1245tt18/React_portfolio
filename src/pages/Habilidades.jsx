import Card from '../components/Card'
import { habilidades, certificacoes } from '../data'

export default function Habilidades() {
  return (
    <section>
      <h1 className="mb-6 font-serif text-3xl font-semibold">Do dado bruto à interface</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {Object.entries(habilidades).map(([grupo, itens]) => (
          <Card key={grupo} titulo={grupo}><ul className="space-y-1">{itens.map((i) => <li key={i}>{i}</li>)}</ul></Card>
        ))}
      </div>
      <h2 className="mb-4 mt-10 font-serif text-2xl font-semibold">Certificações</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {certificacoes.map(([emissor, nome]) => <Card key={nome} etiqueta={emissor} titulo={nome} />)}
      </div>
    </section>
  )
}
