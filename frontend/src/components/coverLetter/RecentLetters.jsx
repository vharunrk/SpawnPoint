import { useState } from 'react'

function RecentLetters({
  letters,
  selectedLetterId,
  onSelect,
  onDelete,
  onRename,
  onToggleFavorite,
  onTogglePinned,
}) {
  const [renamingId, setRenamingId] = useState('')
  const [draftTitle, setDraftTitle] = useState('')

  function startRename(letter) {
    setRenamingId(letter.id)
    setDraftTitle(letter.title)
  }

  function submitRename(letterId) {
    const nextTitle = draftTitle.trim()

    if (nextTitle) {
      onRename(letterId, nextTitle)
    }

    setRenamingId('')
    setDraftTitle('')
  }

  return (
    <div className="space-y-3">
      {letters.map((letter) => {
        const selected = letter.id === selectedLetterId

        return (
          <article
            key={letter.id}
            className={[
              'rounded-lg border bg-white p-3 shadow-sm transition',
              selected ? 'border-[#2f7a66] ring-4 ring-[#e3f4ec]' : 'border-[#dfe6df]',
            ].join(' ')}
          >
            {renamingId === letter.id ? (
              <div className="flex gap-2">
                <input
                  value={draftTitle}
                  onChange={(event) => setDraftTitle(event.target.value)}
                  className="min-w-0 flex-1 rounded-md border border-[#cfdad3] px-3 py-2 text-sm outline-none focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
                />
                <button
                  type="button"
                  onClick={() => submitRename(letter.id)}
                  className="rounded-md bg-[#192f2a] px-3 text-xs font-semibold text-white"
                >
                  Save
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(letter.id)}
                className="w-full text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#17211d]">
                      {letter.title}
                    </h3>
                    <p className="mt-1 truncate text-xs text-[#62716a]">
                      {letter.company || 'No company'} · {letter.jobTitle || 'No role'}
                    </p>
                  </div>
                  <div className="flex gap-1 text-xs">
                    {letter.pinned ? <span title="Pinned">Pin</span> : null}
                    {letter.favorite ? <span title="Favorite">Fav</span> : null}
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#8a978f]">{formatUpdatedAt(letter.updatedAt)}</p>
              </button>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              <SmallButton onClick={() => onTogglePinned(letter.id)}>
                {letter.pinned ? 'Unpin' : 'Pin'}
              </SmallButton>
              <SmallButton onClick={() => onToggleFavorite(letter.id)}>
                {letter.favorite ? 'Unfavorite' : 'Favorite'}
              </SmallButton>
              <SmallButton onClick={() => startRename(letter)}>Rename</SmallButton>
              <SmallButton danger onClick={() => onDelete(letter.id)}>
                Delete
              </SmallButton>
            </div>
          </article>
        )
      })}
    </div>
  )
}

function SmallButton({ children, danger = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-md border px-2.5 py-1.5 text-xs font-semibold transition',
        danger
          ? 'border-[#f2c9bf] text-[#b43d25] hover:bg-[#fff1ed]'
          : 'border-[#d8e0da] text-[#24342f] hover:bg-[#f2f6f3]',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

function formatUpdatedAt(value) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

export default RecentLetters
