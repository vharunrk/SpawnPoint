import { useState } from 'react'

function ChipInput({ label, placeholder, values, onAdd, onRemove }) {
  const [draft, setDraft] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onAdd(draft)
    setDraft('')
  }

  return (
    <div>
      <p className="text-sm font-semibold text-[#24342f]">{label}</p>
      <form className="mt-2 flex gap-2" onSubmit={handleSubmit}>
        <input
          value={draft}
          placeholder={placeholder}
          onChange={(event) => setDraft(event.target.value)}
          className="min-w-0 flex-1 rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm text-[#17211d] outline-none transition placeholder:text-[#9aa8a1] focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
        />
        <button
          type="submit"
          className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
        >
          Add
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {values.map((value) => (
          <span
            key={value}
            className="inline-flex items-center gap-2 rounded-full bg-[#e3f4ec] px-3 py-1.5 text-sm font-medium text-[#1f5f50]"
          >
            {value}
            <button
              type="button"
              aria-label={`Remove ${value}`}
              onClick={() => onRemove(value)}
              className="text-[#1f5f50] transition hover:text-[#b43d25]"
            >
              x
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}

export default ChipInput
