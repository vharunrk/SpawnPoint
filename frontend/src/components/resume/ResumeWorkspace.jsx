import { useState } from 'react'
import { useResumeWorkspace } from '../../hooks/useResumeWorkspace.js'
import { resumeSectionIds } from '../../utils/resumeDefaults.js'
import CertificationsSection from './CertificationsSection.jsx'
import EducationSection from './EducationSection.jsx'
import ExperienceSection from './ExperienceSection.jsx'
import LanguagesSection from './LanguagesSection.jsx'
import PersonalInfoSection from './PersonalInfoSection.jsx'
import ProjectsSection from './ProjectsSection.jsx'
import ResumeActionBar from './ResumeActionBar.jsx'
import ResumePreviewDocument from './ResumePreviewDocument.jsx'
import ResumeSectionNav from './ResumeSectionNav.jsx'
import SkillsSection from './SkillsSection.jsx'

function ResumeWorkspace() {
  const workspace = useResumeWorkspace()

  function renderActiveSection() {
    switch (workspace.activeSection) {
      case resumeSectionIds.personal:
        return (
          <PersonalInfoSection
            personal={workspace.resume.personal}
            errors={workspace.personalErrors}
            touchedFields={workspace.touchedPersonalFields}
            onChange={workspace.updatePersonalField}
            onBlur={workspace.markPersonalFieldTouched}
          />
        )

      case resumeSectionIds.education:
        return (
          <EducationSection
            entries={workspace.resume.education}
            onAdd={workspace.addEntry}
            onDelete={workspace.deleteEntry}
            onUpdate={workspace.updateEntry}
          />
        )

      case resumeSectionIds.experience:
        return (
          <ExperienceSection
            entries={workspace.resume.experience}
            onAdd={workspace.addEntry}
            onDelete={workspace.deleteEntry}
            onUpdate={workspace.updateEntry}
          />
        )

      case resumeSectionIds.projects:
        return (
          <ProjectsSection
            entries={workspace.resume.projects}
            onAdd={workspace.addEntry}
            onDelete={workspace.deleteEntry}
            onUpdate={workspace.updateEntry}
          />
        )

      case resumeSectionIds.skills:
        return (
          <SkillsSection
            skills={workspace.resume.skills}
            onAddChip={workspace.addChip}
            onRemoveChip={workspace.removeChip}
          />
        )

      case resumeSectionIds.languages:
        return (
          <LanguagesSection
            languages={workspace.resume.languages}
            onAddChip={workspace.addChip}
            onRemoveChip={workspace.removeChip}
          />
        )

      case resumeSectionIds.certifications:
        return (
          <CertificationsSection
            entries={workspace.resume.certifications}
            onAdd={workspace.addEntry}
            onDelete={workspace.deleteEntry}
            onUpdate={workspace.updateEntry}
          />
        )

      default:
        return null
    }
  }

  if (workspace.loading) {
    return (
      <div className="rounded-lg border border-[#dfe6df] bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold text-[#53615b]">
          Loading your resume...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <ResumeActionBar
        progress={workspace.progress}
        previewMode={workspace.previewMode}
        saving={workspace.saving}
        onSaveDraft={workspace.saveDraft}
        onReset={workspace.resetWorkspace}
        onDelete={workspace.removeResume}
        onTogglePreview={() =>
          workspace.setPreviewMode((current) => !current)
        }
      />

      {workspace.saveSuccess ? (
        <div className="rounded-md border border-[#bcd8ca] bg-[#e3f4ec] px-4 py-3 text-sm font-semibold text-[#1f5f50]">
          Resume saved successfully.
        </div>
      ) : null}

      {workspace.saveError ? (
        <div className="rounded-md border border-[#f2c9bf] bg-[#fff1ed] px-4 py-3 text-sm font-semibold text-[#b43d25]">
          {workspace.saveError}
        </div>
      ) : null}

      {workspace.previewMode ? (
        <div className="rounded-lg border border-[#dfe6df] bg-[#f1f5f2] p-4 shadow-sm">
          <ResumePreviewDocument resume={workspace.resume} />
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[240px_minmax(0,1fr)_minmax(360px,0.78fr)]">
          <ResumeSectionNav
            activeSection={workspace.activeSection}
            completion={workspace.sectionCompletion}
            onSelect={workspace.setActiveSection}
          />

          <div className="min-w-0">
            {renderActiveSection()}
          </div>

          <aside className="min-w-0 rounded-lg border border-[#dfe6df] bg-[#f1f5f2] p-4 shadow-sm xl:sticky xl:top-40 xl:max-h-[calc(100vh-11rem)] xl:overflow-auto">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
                  Live preview
                </p>
                <h2 className="mt-2 text-lg font-semibold text-[#17211d]">
                  ATS-friendly resume
                </h2>
              </div>
            </div>

            <ResumePreviewDocument resume={workspace.resume} />
          </aside>
        </div>
      )}
    </div>
  )
}

export default ResumeWorkspace