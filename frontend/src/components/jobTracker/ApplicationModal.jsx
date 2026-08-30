import { useState } from 'react'
import {
  createApplication,
  jobPriorities,
  jobStatuses,
  workModes,
} from '../../utils/jobTrackerData.js'

function ApplicationModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState(() => createApplication())

  if (!isOpen) {
    return null
  }

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(form)
    setForm(createApplication())
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#17211d]/40 px-4 py-6">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-lg border border-[#dfe6df] bg-white shadow-xl">
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[#dfe6df] bg-white px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
              New application
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#17211d]">Add Application</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#d8e0da] bg-white px-3 py-2 text-sm font-semibold text-[#24342f] transition hover:bg-[#f2f6f3]"
          >
            Close
          </button>
        </div>

        <form className="grid gap-4 p-6" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <ModalField
              id="job-company"
              label="Company"
              value={form.company}
              required
              onChange={(value) => updateField('company', value)}
            />
            <ModalField
              id="job-position"
              label="Position"
              value={form.position}
              required
              onChange={(value) => updateField('position', value)}
            />
            <ModalField
              id="job-location"
              label="Location"
              value={form.location}
              onChange={(value) => updateField('location', value)}
            />
            <ModalField
              id="job-url"
              label="Job URL"
              value={form.jobUrl}
              onChange={(value) => updateField('jobUrl', value)}
            />
            <ModalField
              id="job-salary"
              label="Salary"
              value={form.salary}
              onChange={(value) => updateField('salary', value)}
            />
            <ModalField
              id="job-applied-date"
              label="Application Date"
              type="date"
              value={form.appliedDate}
              onChange={(value) => updateField('appliedDate', value)}
            />
            <ModalSelect
              id="job-status"
              label="Status"
              value={form.status}
              options={jobStatuses}
              onChange={(value) => updateField('status', value)}
            />
            <ModalSelect
              id="job-priority"
              label="Priority"
              value={form.priority}
              options={jobPriorities}
              onChange={(value) => updateField('priority', value)}
            />
            <ModalSelect
              id="job-work-mode"
              label="Remote / Hybrid / Onsite"
              value={form.workMode}
              options={workModes}
              onChange={(value) => updateField('workMode', value)}
            />
          </div>

          <label className="block" htmlFor="job-notes">
            <span className="text-sm font-semibold text-[#24342f]">Notes</span>
            <textarea
              id="job-notes"
              rows={5}
              value={form.notes}
              onChange={(event) => updateField('notes', event.target.value)}
              className="mt-2 w-full resize-y rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm leading-6 text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
            />
          </label>

          <div className="flex flex-wrap justify-end gap-3 border-t border-[#dfe6df] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#d8e0da] bg-white px-4 py-2.5 text-sm font-semibold text-[#24342f] transition hover:bg-[#f2f6f3]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!form.company.trim() || !form.position.trim()}
              className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c] disabled:cursor-not-allowed disabled:bg-[#9aa8a1]"
            >
              Add Application
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ModalField({ id, label, value, onChange, type = 'text', required = false }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-semibold text-[#24342f]">{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
      />
    </label>
  )
}

function ModalSelect({ id, label, value, options, onChange }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-semibold text-[#24342f]">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm text-[#17211d] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

export default ApplicationModal
