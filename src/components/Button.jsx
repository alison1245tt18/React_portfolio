export default function Button({ as: Tag = 'button', className = '', ...props }) {
  return (
    <Tag
      className={`inline-block rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${className}`}
      {...props}
    />
  )
}
