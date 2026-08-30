import { useRef } from 'react'
import { tones } from '../../utils/coverLetterData.js'
import EditorToolbar from './EditorToolbar.jsx'

function CoverLetterEditor({ letter, autosaveStatus, onUpdate }) {
  const bodyRef = useRef(null)
  const characterCount = [
    letter.company,
    letter.hiringManager,
    letter.jobTitle,
    letter.body,
    letter.closing,
  ].join('').length

  function updateField(field, value) {
    onUpdate({ [field]: value }, `Updated ${field}`)
  }

  function applyFormat(action) {
    const textarea = bodyRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = letter.body.slice(start, end)
    const fallback = selectedText || 'selected text'
    const formats = {
      bold: `**${fallback}**`,
      italic: `*${fallback}*`,
      underline: `__${fallback}__`,
      list: selectedText
        ? selectedText
            .split('\n')
            .map((line) => `- ${line}`)
            .join('\n')
        : '- List item',
      heading: `## ${fallback}`,
    }
    const nextBody = `${letter.body.slice(0, start)}${formats[action]}${letter.body.slice(end)}`

    updateField('body', nextBody)
    window.requestAnimationFrame(() => textarea.focus())
  }

  return (
    <section className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">Editor</p>
          <h2 className="mt-2 text-xl font-semibold text-[#17211d]">{letter.title}</h2>
        </div>
        <div className="rounded-full bg-[#e3f4ec] px-3 py-1.5 text-xs font-semibold text-[#1f5f50]">
          {autosaveStatus}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <EditorField
          id="letter-company"
          label="Company"
          value={letter.company}
          onChange={(value) => updateField('company', value)}
        />
        <EditorField
          id="letter-manager"
          label="Hiring Manager"
          value={letter.hiringManager}
          onChange={(value) => updateField('hiringManager', value)}
        />
        <EditorField
          id="letter-job-title"
          label="Job Title"
          value={letter.jobTitle}
          onChange={(value) => updateField('jobTitle', value)}
        />
        <label className="block" htmlFor="letter-tone">
          <span className="text-sm font-semibold text-[#24342f]">Tone</span>
          <select
            id="letter-tone"
            value={letter.tone}
            onChange={(event) => updateField('tone', event.target.value)}
            className="mt-2 w-full rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
          >
            {tones.map((tone) => (
              <option key={tone} value={tone}>
                {tone}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5">
        <EditorToolbar onFormat={applyFormat} />
        <label className="mt-4 block" htmlFor="letter-body">
          <span className="text-sm font-semibold text-[#24342f]">Body</span>
          <textarea
            ref={bodyRef}
            id="letter-body"
            value={letter.body}
            rows={16}
            onChange={(event) => updateField('body', event.target.value)}
            className="mt-2 w-full resize-y rounded-md border border-[#cfdad3] bg-white px-3 py-3 text-sm leading-6 text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
          />
        </label>
      </div>

      <label className="mt-4 block" htmlFor="letter-closing">
        <span className="text-sm font-semibold text-[#24342f]">Closing</span>
        <textarea
          id="letter-closing"
          value={letter.closing}
          rows={4}
          onChange={(event) => updateField('closing', event.target.value)}
          className="mt-2 w-full resize-y rounded-md border border-[#cfdad3] bg-white px-3 py-3 text-sm leading-6 text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
        />
      </label>

      <div className="mt-4 flex justify-between gap-4 text-sm text-[#62716a]">
        <span>{characterCount.toLocaleString()} characters</span>
        <span>Frontend autosave only</span>
      </div>
    </section>
  )
}

function EditorField({ id, label, value, onChange }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-semibold text-[#24342f]">{label}</span>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
      />
    </label>
  )
}

export default CoverLetterEditor
