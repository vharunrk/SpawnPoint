import { coverLetterTemplates } from '../../utils/coverLetterData.js'

function CoverLetterActionBar({
  selectedTemplateId,
  previewOnly,
  progressLabel,
  onNew,
  onSave,
  onDuplicate,
  onTemplateChange,
  onPreviewToggle,
}) {
  return (
    <section className="sticky top-[73px] z-10 rounded-lg border border-[#dfe6df] bg-white/95 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
            Cover Letter Studio
          </p>
          <p className="mt-2 text-sm font-medium text-[#62716a]">{progressLabel}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onNew}
            className="rounded-md border border-[#d8e0da] bg-white px-4 py-2.5 text-sm font-semibold text-[#24342f] transition hover:bg-[#f2f6f3]"
          >
            New Cover Letter
          </button>
          <button
            type="button"
            onClick={onSave}
            className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={onDuplicate}
            className="rounded-md border border-[#d8e0da] bg-white px-4 py-2.5 text-sm font-semibold text-[#24342f] transition hover:bg-[#f2f6f3]"
          >
            Duplicate
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-md border border-[#d8e0da] bg-[#f2f6f3] px-4 py-2.5 text-sm font-semibold text-[#9aa8a1]"
          >
            Download PDF
          </button>
          <label className="block">
            <span className="sr-only">Template Selector</span>
            <select
              value={selectedTemplateId}
              onChange={(event) => onTemplateChange(event.target.value)}
              className="min-h-11 rounded-md border border-[#cfdad3] bg-white px-3 text-sm font-semibold text-[#24342f] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
            >
              {coverLetterTemplates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={onPreviewToggle}
            className={[
              'rounded-md border px-4 py-2.5 text-sm font-semibold transition',
              previewOnly
                ? 'border-[#2f7a66] bg-[#e3f4ec] text-[#1f5f50]'
                : 'border-[#d8e0da] bg-white text-[#24342f] hover:bg-[#f2f6f3]',
            ].join(' ')}
          >
            Preview Toggle
          </button>
        </div>
      </div>
    </section>
  )
}

export default CoverLetterActionBar
