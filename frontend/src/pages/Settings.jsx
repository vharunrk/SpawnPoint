import PageHeader from '../components/common/PageHeader.jsx'

function Settings() {
  return (
    <>
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        description="A settings foundation for future account, workspace, and notification preferences."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {['Profile', 'Workspace'].map((section) => (
          <section
            key={section}
            className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-[#17211d]">{section}</h2>
            <div className="mt-5 space-y-4">
              <input
                className="w-full rounded-md border border-[#cfdad3] px-3 py-3"
                placeholder={`${section} setting`}
              />
              <label className="flex items-center justify-between text-sm text-[#53615b]">
                Enable placeholder preference
                <input type="checkbox" className="h-4 w-4 accent-[#2f7a66]" />
              </label>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export default Settings
