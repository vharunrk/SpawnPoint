const toolbarActions = [
  { label: 'B', action: 'bold', title: 'Bold' },
  { label: 'I', action: 'italic', title: 'Italic' },
  { label: 'U', action: 'underline', title: 'Underline' },
  { label: 'List', action: 'list', title: 'Bulleted list' },
  { label: 'H2', action: 'heading', title: 'Heading' },
]

function EditorToolbar({ onFormat }) {
  return (
    <div className="flex flex-wrap gap-2 rounded-md border border-[#dfe6df] bg-[#f6f8f5] p-2">
      {toolbarActions.map((item) => (
        <button
          key={item.action}
          type="button"
          title={item.title}
          onClick={() => onFormat(item.action)}
          className="min-h-9 rounded-md border border-[#d8e0da] bg-white px-3 text-sm font-semibold text-[#24342f] transition hover:bg-[#e3f4ec] hover:text-[#1f5f50]"
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default EditorToolbar
