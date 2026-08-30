function TemplateCard({ template, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(template.id)}
      className={[
        'w-full rounded-lg border bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md',
        selected ? 'border-[#2f7a66] ring-4 ring-[#e3f4ec]' : 'border-[#dfe6df]',
      ].join(' ')}
    >
      <span className={`block h-2 w-14 rounded-full ${template.accent}`} />
      <span className="mt-4 block text-sm font-semibold text-[#17211d]">{template.name}</span>
      <span className="mt-2 block text-xs leading-5 text-[#62716a]">{template.description}</span>
    </button>
  )
}

export default TemplateCard
