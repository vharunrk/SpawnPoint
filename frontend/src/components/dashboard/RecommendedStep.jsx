function RecommendedStep({ title, description }) {
  return (
    <section className="rounded-lg border border-[#dfe6df] bg-[#fffaf2] p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b45d38]">
        Recommended next step
      </p>
      <h2 className="mt-3 text-lg font-semibold text-[#17211d]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#62716a]">{description}</p>
    </section>
  )
}

export default RecommendedStep
