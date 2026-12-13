import Button from '../components/Button'
import { PERFIL } from '../config'

export default function Contato() {
  return (
    <section className="space-y-5">
      <h1 className="font-serif text-3xl font-semibold">Vamos conversar</h1>
      <p>São Luís, Maranhão, Brasil</p>
      <div className="flex flex-wrap gap-3">
        <Button as="a" href={PERFIL.linkedin} target="_blank" rel="noreferrer">LinkedIn</Button>
        {PERFIL.email && <Button as="a" href={`mailto:${PERFIL.email}`}>Enviar e-mail</Button>}
      </div>
    </section>
  )
}
