export default function Card({ titulo, children }) {
  return (
    <article className="rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-2 break-words text-lg font-semibold">{titulo}</h2>
      {children}
    </article>
  )
}
