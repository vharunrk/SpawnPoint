import { coverLetterTemplates } from '../../utils/coverLetterData.js'

function CoverLetterPreview({ letter }) {
  const template = coverLetterTemplates.find((item) => item.id === letter.templateId)
  const today = new Intl.DateTimeFormat('en', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  return (
    <section className="rounded-lg border border-[#dfe6df] bg-[#f1f5f2] p-4 shadow-sm xl:sticky xl:top-40 xl:max-h-[calc(100vh-11rem)] xl:overflow-auto">
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">Live Preview</p>
        <h2 className="mt-2 text-lg font-semibold text-[#17211d]">{template?.name} template</h2>
      </div>
      <article className="mx-auto min-h-[760px] bg-white p-8 text-[#17211d] shadow-sm">
        <header className="border-b border-[#dfe6df] pb-5">
          <p className="text-sm font-semibold text-[#2f7a66]">Alex Parker</p>
          <p className="mt-1 text-xs text-[#62716a]">alex.parker@example.com | alexparker.design</p>
          <p className="mt-6 text-sm text-[#53615b]">{today}</p>
        </header>

        <div className="mt-6 space-y-4 text-sm leading-7 text-[#24342f]">
          <p>{letter.hiringManager || 'Hiring Manager'}</p>
          <p>{letter.company || 'Company'}</p>
          <p>Dear {letter.hiringManager || 'Hiring Manager'},</p>
          <p className="font-semibold text-[#17211d]">
            Re: {letter.jobTitle || 'Open Role'} · {letter.tone} tone
          </p>
          <FormattedText value={letter.body || 'Start writing your cover letter body...'} />
          <FormattedText value={letter.closing} />
        </div>
      </article>
    </section>
  )
}

function FormattedText({ value }) {
  const blocks = value.split('\n')

  return (
    <>
      {blocks.map((line, index) => {
        const key = `${line}-${index}`

        if (!line.trim()) {
          return <div key={key} className="h-3" />
        }

        if (line.startsWith('# ')) {
          return (
            <h2 key={key} className="mt-4 text-xl font-semibold text-[#17211d]">
              {line.replace('# ', '')}
            </h2>
          )
        }

        if (line.startsWith('## ')) {
          return (
            <h3 key={key} className="mt-4 text-base font-semibold text-[#17211d]">
              {line.replace('## ', '')}
            </h3>
          )
        }

        if (line.startsWith('- ')) {
          return (
            <div key={key} className="flex gap-2">
              <span>•</span>
              <p>{renderInline(line.replace('- ', ''))}</p>
            </div>
          )
        }

        return <p key={key}>{renderInline(line)}</p>
      })}
    </>
  )
}

function renderInline(line) {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__)/g)

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>
    }

    if (part.startsWith('__') && part.endsWith('__')) {
      return <u key={`${part}-${index}`}>{part.slice(2, -2)}</u>
    }

    return part
  })
}

export default CoverLetterPreview
