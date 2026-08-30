import ChipInput from './ChipInput.jsx'
import SectionPanel from './SectionPanel.jsx'

function LanguagesSection({ languages, onAddChip, onRemoveChip }) {
  return (
    <SectionPanel
      eyebrow="Section 06"
      title="Languages"
      description="List languages that should appear in the resume sidebar."
    >
      <ChipInput
        label="Languages"
        placeholder="Add English, Spanish..."
        values={languages}
        onAdd={(value) => onAddChip('languages', value)}
        onRemove={(value) => onRemoveChip('languages', value)}
      />
    </SectionPanel>
  )
}

export default LanguagesSection
