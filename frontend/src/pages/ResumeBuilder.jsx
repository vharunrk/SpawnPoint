import PageHeader from '../components/common/PageHeader.jsx'
import ResumeWorkspace from '../components/resume/ResumeWorkspace.jsx'

function ResumeBuilder() {
  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="Resume Builder"
        description="Build a complete ATS-friendly resume with structured sections and an immediate live preview."
      />
      <ResumeWorkspace />
    </>
  )
}

export default ResumeBuilder
