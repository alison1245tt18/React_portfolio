import { PERFIL } from '../config'

export default function Footer() {
  return (
    <footer className="border-t border-slate-300 p-4 text-center text-sm dark:border-slate-700">
      © {new Date().getFullYear()} {PERFIL.nome}.{' '}
      <a className="underline" href={`https://github.com/${PERFIL.github}`}>GitHub</a>
    </footer>
  )
}
