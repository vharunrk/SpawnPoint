import RepeatableEntryCard from './RepeatableEntryCard.jsx'
import ResumeTextField from './ResumeTextField.jsx'
import ResumeTextarea from './ResumeTextarea.jsx'
import SectionPanel from './SectionPanel.jsx'

function EducationSection({ entries, onAdd, onDelete, onUpdate }) {
  return (
    <SectionPanel
      eyebrow="Section 02"
      title="Education"
      description="Add academic history and relevant coursework or honors."
      action={
        <button
          type="button"
          onClick={() => onAdd('education')}
          className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
        >
          Add Education
        </button>
      }
    >
      <div className="space-y-4">
        {entries.map((entry) => (
          <RepeatableEntryCard
            key={entry.id}
            title={entry.school || 'Untitled education'}
            subtitle={[entry.degree, entry.fieldOfStudy].filter(Boolean).join(' | ')}
            onDelete={() => onDelete('education', entry.id)}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <ResumeTextField
                id={`school-${entry.id}`}
                label="School"
                value={entry.school}
                onChange={(value) => onUpdate('education', entry.id, 'school', value)}
              />
              <ResumeTextField
                id={`degree-${entry.id}`}
                label="Degree"
                value={entry.degree}
                onChange={(value) => onUpdate('education', entry.id, 'degree', value)}
              />
              <ResumeTextField
                id={`field-${entry.id}`}
                label="Field of Study"
                value={entry.fieldOfStudy}
                onChange={(value) => onUpdate('education', entry.id, 'fieldOfStudy', value)}
              />
              <ResumeTextField
                id={`grade-${entry.id}`}
                label="Grade"
                value={entry.grade}
                onChange={(value) => onUpdate('education', entry.id, 'grade', value)}
              />
              <ResumeTextField
                id={`education-start-${entry.id}`}
                label="Start Date"
                value={entry.startDate}
                onChange={(value) => onUpdate('education', entry.id, 'startDate', value)}
              />
              <ResumeTextField
                id={`education-end-${entry.id}`}
                label="End Date"
                value={entry.endDate}
                onChange={(value) => onUpdate('education', entry.id, 'endDate', value)}
              />
            </div>
            <div className="mt-4">
              <ResumeTextarea
                id={`education-description-${entry.id}`}
                label="Description"
                value={entry.description}
                onChange={(value) => onUpdate('education', entry.id, 'description', value)}
              />
            </div>
          </RepeatableEntryCard>
        ))}
        {!entries.length ? (
          <EmptySection message="No education entries yet." onAdd={() => onAdd('education')} />
        ) : null}
      </div>
    </SectionPanel>
  )
}

function EmptySection({ message, onAdd }) {
  return (
    <div className="rounded-lg border border-dashed border-[#cfdad3] bg-[#fbfcfb] p-6 text-center">
      <p className="text-sm text-[#62716a]">{message}</p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-4 rounded-md border border-[#d8e0da] bg-white px-4 py-2 text-sm font-semibold text-[#24342f] transition hover:bg-[#f2f6f3]"
      >
        Add entry
      </button>
    </div>
  )
}

export default EducationSection
