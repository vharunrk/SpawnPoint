import ResumeTextField from './ResumeTextField.jsx'
import ResumeTextarea from './ResumeTextarea.jsx'
import SectionPanel from './SectionPanel.jsx'

const fields = [
  { name: 'firstName', label: 'First Name' },
  { name: 'lastName', label: 'Last Name' },
  { name: 'professionalTitle', label: 'Professional Title' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'linkedIn', label: 'LinkedIn' },
  { name: 'github', label: 'GitHub' },
  { name: 'portfolio', label: 'Portfolio' },
  { name: 'address', label: 'Address' },
]

function PersonalInfoSection({ personal, errors, touchedFields, onChange, onBlur }) {
  return (
    <SectionPanel
      eyebrow="Section 01"
      title="Personal Information"
      description="Set the resume header, contact details, and a concise professional summary."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <ResumeTextField
            key={field.name}
            id={`personal-${field.name}`}
            label={field.label}
            type={field.type}
            value={personal[field.name]}
            error={touchedFields[field.name] ? errors[field.name] : ''}
            onBlur={() => onBlur(field.name)}
            onChange={(value) => onChange(field.name, value)}
          />
        ))}
      </div>
      <div className="mt-4">
        <ResumeTextarea
          id="personal-summary"
          label="Professional Summary"
          value={personal.summary}
          rows={5}
          error={touchedFields.summary ? errors.summary : ''}
          onBlur={() => onBlur('summary')}
          onChange={(value) => onChange('summary', value)}
        />
      </div>
    </SectionPanel>
  )
}

export default PersonalInfoSection
