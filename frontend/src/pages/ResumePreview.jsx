import PageHeader from '../components/common/PageHeader.jsx'
import ResumeShell from '../components/resume/ResumeShell.jsx'
import { useResumeWorkspace } from '../hooks/useResumeWorkspace.js'

function ResumePreview() {
  const {
    resume,
    loading,
    saveError,
  } = useResumeWorkspace()

  if (loading) {
    return (
      <>
        <PageHeader
          eyebrow="Preview"
          title="Resume Preview"
          description="A clean preview of your saved resume."
        />

        <div className="rounded-lg border border-[#dfe6df] bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold text-[#53615b]">
            Loading your resume...
          </p>
        </div>
      </>
    )
  }

  if (saveError) {
    return (
      <>
        <PageHeader
          eyebrow="Preview"
          title="Resume Preview"
          description="A clean preview of your saved resume."
        />

        <div className="rounded-md border border-[#f2c9bf] bg-[#fff1ed] px-4 py-3 text-sm font-semibold text-[#b43d25]">
          {saveError}
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Preview"
        title="Resume Preview"
        description="A clean preview of your saved resume."
      />

      <ResumeShell resume={resume} />
    </>
  )
}

export default ResumePreview