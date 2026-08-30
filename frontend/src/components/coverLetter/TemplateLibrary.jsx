import { coverLetterTemplates } from '../../utils/coverLetterData.js'
import TemplateCard from './TemplateCard.jsx'

function TemplateLibrary({ selectedTemplateId, onSelectTemplate }) {
  return (
    <section className="rounded-lg border border-[#dfe6df] bg-white p-4 shadow-sm xl:sticky xl:top-40">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">Templates</p>
      <h2 className="mt-2 text-lg font-semibold text-[#17211d]">Template Library</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        {coverLetterTemplates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={template.id === selectedTemplateId}
            onSelect={onSelectTemplate}
          />
        ))}
      </div>
    </section>
  )
}

export default TemplateLibrary
