function FormCard({ eyebrow, title, description, children, footer }) {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-lg border border-[#dfe6df] bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#17211d]">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-[#62716a]">{description}</p>
        {children}
      </div>
      {footer ? <div className="mt-6 text-center text-sm text-[#62716a]">{footer}</div> : null}
    </div>
  )
}

export default FormCard
