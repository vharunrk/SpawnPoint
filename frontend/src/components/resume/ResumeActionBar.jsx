function ResumeActionBar({
  progress,
  previewMode,
  saving,
  onSaveDraft,
  onReset,
  onDelete,
  onTogglePreview,
}) {
  return (
    <div className="sticky top-[73px] z-10 rounded-lg border border-[#dfe6df] bg-white/95 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-[220px] flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[#17211d]">
              Resume progress
            </p>

            <p className="text-sm font-bold text-[#2f7a66]">
              {progress}%
            </p>
          </div>

          <div className="mt-2 h-2 rounded-full bg-[#edf2ee]">
            <div
              className="h-2 rounded-full bg-[#2f7a66]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onSaveDraft}
            disabled={saving}
            className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </button>

          <button
            type="button"
            onClick={onReset}
            disabled={saving}
            className="rounded-md border border-[#d8e0da] bg-white px-4 py-2.5 text-sm font-semibold text-[#24342f] transition hover:bg-[#f2f6f3] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={onDelete}
            disabled={saving}
            className="rounded-md border border-[#e3c5be] bg-white px-4 py-2.5 text-sm font-semibold text-[#b43d25] transition hover:bg-[#fff1ed] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Delete Resume
          </button>

          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-md border border-[#d8e0da] bg-[#f2f6f3] px-4 py-2.5 text-sm font-semibold text-[#9aa8a1]"
          >
            Export PDF
          </button>

          <button
            type="button"
            onClick={onTogglePreview}
            className={[
              'rounded-md border px-4 py-2.5 text-sm font-semibold transition',
              previewMode
                ? 'border-[#2f7a66] bg-[#e3f4ec] text-[#1f5f50]'
                : 'border-[#d8e0da] bg-white text-[#24342f] hover:bg-[#f2f6f3]',
            ].join(' ')}
          >
            Preview Mode
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResumeActionBar