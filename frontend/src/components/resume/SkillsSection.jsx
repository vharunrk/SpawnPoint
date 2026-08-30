import ChipInput from './ChipInput.jsx'
import SectionPanel from './SectionPanel.jsx'

function SkillsSection({ skills, onAddChip, onRemoveChip }) {
  return (
    <SectionPanel
      eyebrow="Section 05"
      title="Skills"
      description="Add technical and soft skills as compact, removable chips."
    >
      <div className="grid gap-6">
        <ChipInput
          label="Technical Skills"
          placeholder="Add React, Python, ATS Optimization..."
          values={skills.technical}
          onAdd={(value) => onAddChip('technical', value)}
          onRemove={(value) => onRemoveChip('technical', value)}
        />
        <ChipInput
          label="Soft Skills"
          placeholder="Add Leadership, Communication..."
          values={skills.soft}
          onAdd={(value) => onAddChip('soft', value)}
          onRemove={(value) => onRemoveChip('soft', value)}
        />
      </div>
    </SectionPanel>
  )
}

export default SkillsSection
