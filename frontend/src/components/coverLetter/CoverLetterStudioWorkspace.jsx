import { coverLetterTemplates } from '../../utils/coverLetterData.js'
import CoverLetterActionBar from './CoverLetterActionBar.jsx'
import CoverLetterEditor from './CoverLetterEditor.jsx'
import CoverLetterPreview from './CoverLetterPreview.jsx'
import LetterSidebar from './LetterSidebar.jsx'
import TemplateLibrary from './TemplateLibrary.jsx'

function CoverLetterStudioWorkspace({ studio }) {
  const selectedTemplate = coverLetterTemplates.find(
    (template) => template.id === studio.selectedLetter.templateId,
  )
  const progressLabel = `${studio.autosaveStatus} · ${selectedTemplate?.name || 'Professional'} template`

  return (
    <div className="space-y-5">
      <CoverLetterActionBar
        selectedTemplateId={studio.selectedLetter.templateId}
        previewOnly={studio.previewOnly}
        progressLabel={progressLabel}
        onNew={studio.createNewLetter}
        onSave={() => studio.updateSelectedLetter({}, 'Saved draft')}
        onDuplicate={studio.duplicateLetter}
        onTemplateChange={(templateId) =>
          studio.updateSelectedLetter({ templateId }, 'Changed template')
        }
        onPreviewToggle={() => studio.setPreviewOnly((current) => !current)}
      />

      {studio.previewOnly ? (
        <CoverLetterPreview letter={studio.selectedLetter} />
      ) : (
        <div className="grid gap-5 2xl:grid-cols-[280px_280px_minmax(0,1fr)_minmax(360px,0.82fr)]">
          <LetterSidebar
            letters={studio.filteredLetters}
            search={studio.search}
            selectedLetterId={studio.selectedLetterId}
            onSearch={studio.setSearch}
            onSelect={studio.setSelectedLetterId}
            onDelete={studio.deleteLetter}
            onRename={studio.renameLetter}
            onToggleFavorite={studio.toggleFavorite}
            onTogglePinned={studio.togglePinned}
          />
          <TemplateLibrary
            selectedTemplateId={studio.selectedLetter.templateId}
            onSelectTemplate={(templateId) =>
              studio.updateSelectedLetter({ templateId }, 'Changed template')
            }
          />
          <CoverLetterEditor
            letter={studio.selectedLetter}
            autosaveStatus={studio.autosaveStatus}
            onUpdate={studio.updateSelectedLetter}
          />
          <CoverLetterPreview letter={studio.selectedLetter} />
        </div>
      )}
    </div>
  )
}

export default CoverLetterStudioWorkspace
