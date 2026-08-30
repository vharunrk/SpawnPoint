import RepeatableEntryCard from './RepeatableEntryCard.jsx'
import ResumeTextField from './ResumeTextField.jsx'
import ResumeTextarea from './ResumeTextarea.jsx'
import SectionPanel from './SectionPanel.jsx'

function ExperienceSection({ entries, onAdd, onDelete, onUpdate }) {
  return (
    <SectionPanel
      eyebrow="Section 03"
      title="Experience"
      description="Capture role scope, responsibilities, and measurable achievements."
      action={
        <button
          type="button"
          onClick={() => onAdd('experience')}
          className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
        >
          Add Job
        </button>
      }
    >
      <div className="space-y-4">
        {entries.map((entry) => (
          <RepeatableEntryCard
            key={entry.id}
            title={entry.position || 'Untitled role'}
            subtitle={[entry.company, entry.location].filter(Boolean).join(' | ')}
            onDelete={() => onDelete('experience', entry.id)}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <ResumeTextField
                id={`company-${entry.id}`}
                label="Company"
                value={entry.company}
                onChange={(value) => onUpdate('experience', entry.id, 'company', value)}
              />
              <ResumeTextField
                id={`position-${entry.id}`}
                label="Position"
                value={entry.position}
                onChange={(value) => onUpdate('experience', entry.id, 'position', value)}
              />
              <ResumeTextField
                id={`location-${entry.id}`}
                label="Location"
                value={entry.location}
                onChange={(value) => onUpdate('experience', entry.id, 'location', value)}
              />
              <ResumeTextField
                id={`experience-start-${entry.id}`}
                label="Start Date"
                value={entry.startDate}
                onChange={(value) => onUpdate('experience', entry.id, 'startDate', value)}
              />
              <ResumeTextField
                id={`experience-end-${entry.id}`}
                label="End Date"
                value={entry.endDate}
                onChange={(value) => onUpdate('experience', entry.id, 'endDate', value)}
              />
              <label className="flex items-center gap-3 self-end rounded-md border border-[#cfdad3] bg-white px-3 py-2.5 text-sm font-semibold text-[#24342f]">
                <input
                  type="checkbox"
                  checked={entry.currentJob}
                  onChange={(event) =>
                    onUpdate('experience', entry.id, 'currentJob', event.target.checked)
                  }
                  className="h-4 w-4 accent-[#2f7a66]"
                />
                Current Job
              </label>
            </div>
            <div className="mt-4 grid gap-4">
              <ResumeTextarea
                id={`responsibilities-${entry.id}`}
                label="Responsibilities"
                value={entry.responsibilities}
                onChange={(value) => onUpdate('experience', entry.id, 'responsibilities', value)}
              />
              <ResumeTextarea
                id={`achievements-${entry.id}`}
                label="Achievements"
                value={entry.achievements}
                onChange={(value) => onUpdate('experience', entry.id, 'achievements', value)}
              />
            </div>
          </RepeatableEntryCard>
        ))}
      </div>
    </SectionPanel>
  )
}

export default ExperienceSection
