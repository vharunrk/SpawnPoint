import { resumeSections } from '../../utils/resumeDefaults.js'

function ResumeSectionNav({ activeSection, completion, onSelect }) {
  return (
    <aside className="rounded-lg border border-[#dfe6df] bg-white p-4 shadow-sm lg:sticky lg:top-40">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
        Resume sections
      </p>
      <div className="mt-4 space-y-2">
        {resumeSections.map((section) => {
          const isActive = section.id === activeSection
          const isComplete = completion[section.id]

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelect(section.id)}
              className={[
                'w-full rounded-md border px-3 py-3 text-left transition',
                isActive
                  ? 'border-[#2f7a66] bg-[#e3f4ec]'
                  : 'border-[#dfe6df] bg-white hover:bg-[#f6f8f5]',
              ].join(' ')}
            >
              <span className="block text-sm font-semibold text-[#17211d]">{section.label}</span>
              <span
                className={[
                  'mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold',
                  isComplete ? 'bg-[#e3f4ec] text-[#1f5f50]' : 'bg-[#fff1ed] text-[#b43d25]',
                ].join(' ')}
              >
                {isComplete ? 'Complete' : 'Needs info'}
              </span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}

export default ResumeSectionNav
