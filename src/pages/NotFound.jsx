import { Link } from 'react-router-dom'

export default function NotFound() {
  return <p>Página não encontrada. <Link className="underline" to="/">Voltar ao início</Link></p>
}
