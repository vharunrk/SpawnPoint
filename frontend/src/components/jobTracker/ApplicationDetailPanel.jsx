import { useEffect, useState } from 'react'
import {
  jobPriorities,
  jobStatuses,
  workModes,
} from '../../utils/jobTrackerData.js'

function ApplicationDetailPanel({
  application,
  onClose,
  onUpdate,
  onDelete,
  onAnalyze,
  saving,
}) {
  const [form, setForm] = useState(null)

  useEffect(() => {
    if (application) {
      setForm({
        company: application.company || '',
        position: application.position || '',
        location: application.location || '',
        jobUrl: application.jobUrl || '',
        salary: application.salary || '',
        appliedDate: application.appliedDate
          ? application.appliedDate.slice(0, 10)
          : '',
        status: application.status || 'saved',
        priority: application.priority || 'Medium',
        workMode:
          application.workMode || 'Not specified',
        notes: application.notes || '',
        contactName:
          application.contactName || '',
        contactEmail:
          application.contactEmail || '',
      })
    }
  }, [application])

  if (!application || !form) {
    return null
  }

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function handleSave(event) {
    event.preventDefault()

    const success = await onUpdate(
      application.id,
      form,
    )

    if (success) {
      onClose()
    }
  }

  async function handleDelete() {
    await onDelete(application.id)
  }

  return (
    <aside className="fixed inset-y-0 right-0 z-40 w-full max-w-xl overflow-auto border-l border-[#dfe6df] bg-white shadow-xl">
      <div className="sticky top-0 z-10 border-b border-[#dfe6df] bg-white px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
              Application
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#17211d]">
              Edit application
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#d8e0da] px-3 py-2 text-sm font-semibold text-[#24342f] hover:bg-[#f2f6f3]"
          >
            Close
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 p-6"
      >
        <section className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Company"
            value={form.company}
            required
            onChange={(value) =>
              updateField('company', value)
            }
          />

          <Field
            label="Position"
            value={form.position}
            required
            onChange={(value) =>
              updateField('position', value)
            }
          />

          <Field
            label="Location"
            value={form.location}
            onChange={(value) =>
              updateField('location', value)
            }
          />

          <Field
            label="Salary"
            value={form.salary}
            onChange={(value) =>
              updateField('salary', value)
            }
          />

          <Field
            label="Job URL"
            value={form.jobUrl}
            onChange={(value) =>
              updateField('jobUrl', value)
            }
          />

          <Field
            label="Application date"
            type="date"
            value={form.appliedDate}
            onChange={(value) =>
              updateField('appliedDate', value)
            }
          />

          <SelectField
            label="Status"
            value={form.status}
            options={jobStatuses}
            onChange={(value) =>
              updateField('status', value)
            }
          />

          <SelectField
            label="Priority"
            value={form.priority}
            options={jobPriorities}
            onChange={(value) =>
              updateField('priority', value)
            }
          />

          <SelectField
            label="Work mode"
            value={form.workMode}
            options={workModes}
            onChange={(value) =>
              updateField('workMode', value)
            }
          />

          <Field
            label="Contact name"
            value={form.contactName}
            onChange={(value) =>
              updateField('contactName', value)
            }
          />

          <Field
            label="Contact email"
            value={form.contactEmail}
            type="email"
            onChange={(value) =>
              updateField('contactEmail', value)
            }
          />
        </section>

        <section>
          <label className="block">
            <span className="text-sm font-semibold text-[#24342f]">
              Notes
            </span>

            <textarea
              rows={7}
              value={form.notes}
              onChange={(event) =>
                updateField(
                  'notes',
                  event.target.value,
                )
              }
              className="mt-2 w-full resize-y rounded-md border border-[#cfdad3] px-3 py-2.5 text-sm leading-6 text-[#17211d] outline-none focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
            />
          </label>
        </section>

        <section className="border-t border-[#dfe6df] pt-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7d8a84]">
            Timeline
          </p>

          <div className="mt-3 space-y-2">
            {application.timeline?.length ? (
              application.timeline.map(
                (item, index) => (
                  <p
                    key={`${item}-${index}`}
                    className="text-sm text-[#53615b]"
                  >
                    {item}
                  </p>
                ),
              )
            ) : (
              <p className="text-sm text-[#9aa8a1]">
                No timeline entries.
              </p>
            )}
          </div>
        </section>

        <div className="space-y-3 border-t border-[#dfe6df] pt-5">

          <button
            type="button"
            onClick={() => onAnalyze(application)}
            disabled={!application.jobDescription}
            className="w-full rounded-md bg-[#2f7a66] px-4 py-3 text-sm font-semibold text-white hover:bg-[#245f50] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {application.jobDescription
              ? 'Analyze with ATS'
              : 'No Job Description Available'}
          </button>

          <div className="flex items-center justify-between border-t border-[#dfe6df] pt-5">
            <button
              type="button"
              onClick={handleDelete}
              disabled={saving}
              className="rounded-md border border-[#efc8bd] px-4 py-2.5 text-sm font-semibold text-[#b43d25] hover:bg-[#fff1ed] disabled:opacity-50"
            >
              Delete Application
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="rounded-md border border-[#d8e0da] px-4 py-2.5 text-sm font-semibold text-[#24342f] hover:bg-[#f2f6f3]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  saving ||
                  !form.company.trim() ||
                  !form.position.trim()
                }
                className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0f201c] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </aside>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[#24342f]">
        {label}
      </span>

      <input
        type={type}
        value={value}
        required={required}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="mt-2 w-full rounded-md border border-[#cfdad3] px-3 py-2.5 text-sm text-[#17211d] outline-none focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
      />
    </label>
  )
}

function SelectField({
  label,
  value,
  options,
  onChange,
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[#24342f]">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="mt-2 w-full rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm text-[#17211d] outline-none focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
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

export default ApplicationDetailPanel