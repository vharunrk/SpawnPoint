import ResumePreviewDocument from './ResumePreviewDocument.jsx'

function ResumeShell({ resume }) {
  return (
    <div className="rounded-lg border border-[#dfe6df] bg-[#f1f5f2] p-4 shadow-sm">
      <ResumePreviewDocument resume={resume} />
    </div>
  )
}

export default ResumeShell