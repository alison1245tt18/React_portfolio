import Card from '../components/Card'
import { formacao } from '../data'

const h2 = 'mb-4 mt-10 font-serif text-2xl font-semibold'

export default function Sobre() {
  return (
    <section>
      <h1 className="mb-6 font-serif text-3xl font-semibold">Base técnica em construção</h1>
      <div className="max-w-prose space-y-4">
        <p>Sou aluno de Análise e Desenvolvimento de Sistemas, com certificado do curso técnico de 3 anos em Ciência da Computação.</p>
        <p>Ao mesmo tempo, venho construindo uma base técnica ampla: Python, análise e visualização de dados, dashboards em Power BI, visão computacional, automação com IA/agentes, e desenvolvimento front-end (HTML, CSS, JavaScript) com prototipagem de interfaces no Figma.</p>
        <p>Aplico tecnologia e análise de dados para resolver problemas reais e apoiar decisões e sigo evoluindo continuamente.</p>
      </div>
      <h2 className={h2}>Trajetória profissional</h2>
      <Card titulo="Estagiário em Front/Back-end" etiqueta="Globaltec">Estudando front-end no 2º período da Universidade Ceuma.</Card>
      <h2 className={h2}>Formação</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {formacao.map(([curso, info]) => <Card key={curso} titulo={curso}>{info}</Card>)}
      </div>
    </section>
  )
}
