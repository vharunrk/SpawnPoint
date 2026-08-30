function PromptPanel() {
  return (
    <section className="rounded-lg border border-[#dfe6df] bg-white shadow-sm">
      <div className="border-b border-[#dfe6df] p-5">
        <h2 className="text-lg font-semibold text-[#17211d]">Assistant workspace</h2>
        <p className="mt-1 text-sm text-[#62716a]">
          A placeholder interface for future AI features.
        </p>
      </div>
      <div className="space-y-4 p-5">
        <div className="max-w-2xl rounded-md bg-[#f3f6f3] p-4 text-sm text-[#53615b]">
          Ask for role positioning, resume feedback, job-search planning, or interview prep.
        </div>
        <div className="ml-auto max-w-2xl rounded-md bg-[#192f2a] p-4 text-sm text-white">
          Help me tailor this resume for a senior product role.
        </div>
      </div>
      <div className="border-t border-[#dfe6df] p-5">
        <textarea
          rows="4"
          placeholder="Draft a future prompt..."
          className="w-full resize-none rounded-md border border-[#cfdad3] p-3 outline-none focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
        />
      </div>
    </section>
  )
}

export default PromptPanel
