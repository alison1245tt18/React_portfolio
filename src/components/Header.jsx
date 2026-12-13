import { NavLink } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { PERFIL } from '../config'
import Button from './Button'

const links = [['/', 'Início'], ['/sobre', 'Sobre'], ['/projetos', 'Projetos'], ['/habilidades', 'Habilidades'], ['/contato', 'Contato']]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header className="border-b border-slate-300 dark:border-slate-700">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 p-4">
        <strong>{PERFIL.nome}</strong>
        <nav className="flex flex-wrap gap-4 text-sm">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'font-semibold underline underline-offset-8' : 'hover:underline')}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Button onClick={toggleTheme}>{theme === 'light' ? 'Tema escuro' : 'Tema claro'}</Button>
      </div>
    </header>
  )
}
