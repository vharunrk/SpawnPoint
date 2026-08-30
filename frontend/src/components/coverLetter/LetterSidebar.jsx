import RecentLetters from './RecentLetters.jsx'

function LetterSidebar({
  letters,
  search,
  selectedLetterId,
  onSearch,
  onSelect,
  onDelete,
  onRename,
  onToggleFavorite,
  onTogglePinned,
}) {
  const pinnedCount = letters.filter((letter) => letter.pinned).length
  const favoriteCount = letters.filter((letter) => letter.favorite).length

  return (
    <aside className="rounded-lg border border-[#dfe6df] bg-white p-4 shadow-sm xl:sticky xl:top-40">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">Sidebar</p>
      <h2 className="mt-2 text-lg font-semibold text-[#17211d]">Recent Cover Letters</h2>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <SummaryPill label="Pinned" value={pinnedCount} />
        <SummaryPill label="Favorites" value={favoriteCount} />
      </div>
      <label className="mt-4 block">
        <span className="sr-only">Search recent cover letters</span>
        <input
          type="search"
          value={search}
          placeholder="Search letters"
          onChange={(event) => onSearch(event.target.value)}
          className="min-h-11 w-full rounded-md border border-[#cfdad3] bg-white px-3 text-sm text-[#17211d] outline-none transition placeholder:text-[#9aa8a1] focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
        />
      </label>
      <div className="mt-4 max-h-[620px] overflow-auto pr-1">
        <RecentLetters
          letters={letters}
          selectedLetterId={selectedLetterId}
          onSelect={onSelect}
          onDelete={onDelete}
          onRename={onRename}
          onToggleFavorite={onToggleFavorite}
          onTogglePinned={onTogglePinned}
        />
      </div>
    </aside>
  )
}

function SummaryPill({ label, value }) {
  return (
    <div className="rounded-md bg-[#f1f5f2] px-3 py-2">
      <p className="text-xs text-[#62716a]">{label}</p>
      <p className="mt-1 text-lg font-semibold text-[#17211d]">{value}</p>
    </div>
  )
}

export default LetterSidebar
