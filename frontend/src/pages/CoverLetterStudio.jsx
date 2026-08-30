import CoverLetterStudioWorkspace from '../components/coverLetter/CoverLetterStudioWorkspace.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import { useCoverLetterStudio } from '../hooks/useCoverLetterStudio.js'

function CoverLetterStudio() {
  const studio = useCoverLetterStudio()

  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Cover Letter Studio"
        description="Create, organize, and preview tailored cover letters with reusable templates and a focused writing workspace."
      />
      <CoverLetterStudioWorkspace studio={studio} />
    </>
  )
}

export default CoverLetterStudio
