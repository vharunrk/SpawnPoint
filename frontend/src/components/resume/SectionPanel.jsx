function SectionPanel({ eyebrow, title, description, children, action }) {
  return (
    <section className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">{eyebrow}</p>
          <h2 className="mt-2 text-xl font-semibold text-[#17211d]">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-[#62716a]">{description}</p>
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default SectionPanel
