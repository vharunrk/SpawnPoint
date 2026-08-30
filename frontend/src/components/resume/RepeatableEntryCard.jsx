import { useState } from 'react'

function RepeatableEntryCard({ title, subtitle, children, onDelete, defaultCollapsed = false }) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)

  return (
    <article className="rounded-lg border border-[#dfe6df] bg-[#fbfcfb] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#17211d]">{title}</h3>
          {subtitle ? <p className="mt-1 text-xs text-[#7d8a84]">{subtitle}</p> : null}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCollapsed((current) => !current)}
            className="rounded-md border border-[#d8e0da] bg-white px-3 py-2 text-xs font-semibold text-[#24342f] transition hover:bg-[#f2f6f3]"
          >
            {collapsed ? 'Expand' : 'Collapse'}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-md border border-[#f2c9bf] bg-white px-3 py-2 text-xs font-semibold text-[#b43d25] transition hover:bg-[#fff1ed]"
          >
            Delete
          </button>
        </div>
      </div>
      {!collapsed ? <div className="mt-5">{children}</div> : null}
    </article>
  )
}

export default RepeatableEntryCard
