export default function Button({ as: Tag = 'button', className = '', ...props }) {
  return <Tag className={`inline-block rounded-sm bg-[#D72638] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A81D2C] ${className}`} {...props} />
}
