function ResumePreviewDocument({ resume }) {
  const { personal, education, experience, projects, skills, languages, certifications } = resume
  const fullName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Your Name'
  const contact = [personal.email, personal.phone, personal.address].filter(Boolean).join(' | ')
  const links = [personal.linkedIn, personal.github, personal.portfolio].filter(Boolean).join(' | ')

  return (
    <article className="mx-auto min-h-[760px] w-full max-w-3xl bg-white p-8 text-[#17211d] shadow-sm">
      <header className="border-b border-[#dfe6df] pb-5">
        <h1 className="text-3xl font-bold tracking-wide">{fullName}</h1>
        {personal.professionalTitle ? (
          <p className="mt-2 text-base font-semibold text-[#2f7a66]">
            {personal.professionalTitle}
          </p>
        ) : null}
        {contact ? <p className="mt-3 text-xs text-[#53615b]">{contact}</p> : null}
        {links ? <p className="mt-1 text-xs text-[#53615b]">{links}</p> : null}
      </header>

      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_0.38fr]">
        <main className="space-y-6">
          {personal.summary ? (
            <PreviewSection title="Professional Summary">
              <p className="text-sm leading-6 text-[#24342f]">{personal.summary}</p>
            </PreviewSection>
          ) : null}

          {experience.length ? (
            <PreviewSection title="Experience">
              <div className="space-y-5">
                {experience.map((job) => (
                  <div key={job.id}>
                    <div className="flex flex-wrap justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold">{job.position || 'Position'}</h3>
                        <p className="text-sm text-[#53615b]">
                          {[job.company, job.location].filter(Boolean).join(' | ')}
                        </p>
                      </div>
                      <p className="text-xs font-medium text-[#7d8a84]">
                        {[job.startDate, job.currentJob ? 'Present' : job.endDate]
                          .filter(Boolean)
                          .join(' - ')}
                      </p>
                    </div>
                    {job.responsibilities ? (
                      <p className="mt-2 text-sm leading-6 text-[#24342f]">
                        {job.responsibilities}
                      </p>
                    ) : null}
                    {job.achievements ? (
                      <p className="mt-2 text-sm leading-6 text-[#24342f]">{job.achievements}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </PreviewSection>
          ) : null}

          {projects.length ? (
            <PreviewSection title="Projects">
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="text-sm font-bold">{project.name || 'Project Name'}</h3>
                    {project.description ? (
                      <p className="mt-1 text-sm leading-6 text-[#24342f]">{project.description}</p>
                    ) : null}
                    {project.technologies ? (
                      <p className="mt-1 text-xs font-semibold text-[#53615b]">
                        {project.technologies}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </PreviewSection>
          ) : null}
        </main>

        <aside className="space-y-6">
          {education.length ? (
            <PreviewSection title="Education">
              <div className="space-y-4">
                {education.map((item) => (
                  <div key={item.id}>
                    <h3 className="text-sm font-bold">{item.school || 'School'}</h3>
                    <p className="text-xs leading-5 text-[#53615b]">
                      {[item.degree, item.fieldOfStudy].filter(Boolean).join(', ')}
                    </p>
                    <p className="text-xs text-[#7d8a84]">
                      {[item.startDate, item.endDate].filter(Boolean).join(' - ')}
                    </p>
                    {item.grade ? <p className="text-xs text-[#53615b]">{item.grade}</p> : null}
                  </div>
                ))}
              </div>
            </PreviewSection>
          ) : null}

          <PreviewChipSection title="Technical Skills" items={skills.technical} />
          <PreviewChipSection title="Soft Skills" items={skills.soft} />
          <PreviewChipSection title="Languages" items={languages} />

          {certifications.length ? (
            <PreviewSection title="Certifications">
              <div className="space-y-3">
                {certifications.map((certification) => (
                  <div key={certification.id}>
                    <h3 className="text-sm font-bold">{certification.name || 'Certification'}</h3>
                    <p className="text-xs text-[#53615b]">
                      {[certification.issuer, certification.date].filter(Boolean).join(' | ')}
                    </p>
                  </div>
                ))}
              </div>
            </PreviewSection>
          ) : null}
        </aside>
      </div>
    </article>
  )
}

function PreviewSection({ title, children }) {
  return (
    <section>
      <h2 className="border-b border-[#dfe6df] pb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function PreviewChipSection({ title, items }) {
  if (!items.length) {
    return null
  }

  return (
    <PreviewSection title={title}>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full bg-[#eef4f0] px-2.5 py-1 text-xs text-[#24342f]">
            {item}
          </span>
        ))}
      </div>
    </PreviewSection>
  )
}

export default ResumePreviewDocument
