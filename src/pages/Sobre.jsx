import Card from '../components/Card'

export default function Sobre() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Sobre</h1>
      <p className="max-w-prose">Escreva aqui sua formação, interesses e objetivos.</p>
      <Card titulo="Tecnologias">
        <p>React, React Router, Tailwind CSS e JavaScript.</p>
      </Card>
    </section>
  )
}
