export default function Card({ titulo, etiqueta, children }) {
  return (
    <article className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#202020]">
      {etiqueta && <p className="mb-2 font-mono text-xs text-[#D72638]">{etiqueta}</p>}
      <h3 className="break-words font-serif text-lg font-semibold">{titulo}</h3>
      {children && <div className="mt-2 text-sm opacity-80">{children}</div>}
    </article>
  )
}
