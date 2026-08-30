import RepeatableEntryCard from './RepeatableEntryCard.jsx'
import ResumeTextField from './ResumeTextField.jsx'
import ResumeTextarea from './ResumeTextarea.jsx'
import SectionPanel from './SectionPanel.jsx'

function ProjectsSection({ entries, onAdd, onDelete, onUpdate }) {
  return (
    <SectionPanel
      eyebrow="Section 04"
      title="Projects"
      description="Showcase practical work, shipped products, and technical context."
      action={
        <button
          type="button"
          onClick={() => onAdd('projects')}
          className="rounded-md bg-[#192f2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
        >
          Add Project
        </button>
      }
    >
      <div className="space-y-4">
        {entries.map((entry) => (
          <RepeatableEntryCard
            key={entry.id}
            title={entry.name || 'Untitled project'}
            subtitle={entry.technologies}
            onDelete={() => onDelete('projects', entry.id)}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <ResumeTextField
                id={`project-name-${entry.id}`}
                label="Project Name"
                value={entry.name}
                onChange={(value) => onUpdate('projects', entry.id, 'name', value)}
              />
              <ResumeTextField
                id={`project-tech-${entry.id}`}
                label="Technologies"
                value={entry.technologies}
                onChange={(value) => onUpdate('projects', entry.id, 'technologies', value)}
              />
              <ResumeTextField
                id={`project-github-${entry.id}`}
                label="GitHub URL"
                value={entry.githubUrl}
                onChange={(value) => onUpdate('projects', entry.id, 'githubUrl', value)}
              />
              <ResumeTextField
                id={`project-live-${entry.id}`}
                label="Live URL"
                value={entry.liveUrl}
                onChange={(value) => onUpdate('projects', entry.id, 'liveUrl', value)}
              />
            </div>
            <div className="mt-4">
              <ResumeTextarea
                id={`project-description-${entry.id}`}
                label="Description"
                value={entry.description}
                onChange={(value) => onUpdate('projects', entry.id, 'description', value)}
              />
            </div>
          </RepeatableEntryCard>
        ))}
      </div>
    </SectionPanel>
  )
}

export default ProjectsSection
