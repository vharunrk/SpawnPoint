import RepeatableEntryCard from './RepeatableEntryCard.jsx'
import ResumeTextField from './ResumeTextField.jsx'
import SectionPanel from './SectionPanel.jsx'

function CertificationsSection({ entries, onAdd, onDelete, onUpdate }) {
  return (
    <SectionPanel
      eyebrow="Section 07"
      title="Certifications"
      description="Add credentials, issuing organizations, and verification links."
      action={
        <button
          type="button"
          onClick={() => onAdd('certifications')}
          className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
        >
          Add Certification
        </button>
      }
    >
      <div className="space-y-4">
        {entries.map((entry) => (
          <RepeatableEntryCard
            key={entry.id}
            title={entry.name || 'Untitled certification'}
            subtitle={[entry.issuer, entry.date].filter(Boolean).join(' | ')}
            onDelete={() => onDelete('certifications', entry.id)}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <ResumeTextField
                id={`certification-name-${entry.id}`}
                label="Certification"
                value={entry.name}
                onChange={(value) => onUpdate('certifications', entry.id, 'name', value)}
              />
              <ResumeTextField
                id={`certification-issuer-${entry.id}`}
                label="Issuer"
                value={entry.issuer}
                onChange={(value) => onUpdate('certifications', entry.id, 'issuer', value)}
              />
              <ResumeTextField
                id={`certification-date-${entry.id}`}
                label="Date"
                value={entry.date}
                onChange={(value) => onUpdate('certifications', entry.id, 'date', value)}
              />
              <ResumeTextField
                id={`certification-url-${entry.id}`}
                label="Credential URL"
                value={entry.credentialUrl}
                onChange={(value) => onUpdate('certifications', entry.id, 'credentialUrl', value)}
              />
            </div>
          </RepeatableEntryCard>
        ))}
      </div>
    </SectionPanel>
  )
}

export default CertificationsSection
