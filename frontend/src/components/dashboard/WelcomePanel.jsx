function WelcomePanel({ user, resume }) {
  const fullName =
    user?.fullName ||
    resume?.personal?.firstName ||
    'there'

  const nameParts = fullName.split(/\s+/).filter(Boolean)

  const initials = nameParts
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  const professionalTitle =
    resume?.personal?.professionalTitle ||
    'Career workspace'

  return (
    <section className="overflow-hidden rounded-lg border border-[#dfe6df] bg-[#192f2a] shadow-sm">
      <div className="grid gap-8 p-6 text-white md:grid-cols-[1fr_auto] md:items-center lg:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9ad8c5]">
            Career command center
          </p>

          <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
            Welcome back, {nameParts[0] || 'there'}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#d9e4de] md:text-base">
            Keep your momentum going. Your career workspace is ready for your
            next move.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/10 p-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-[#e86f55] text-xl font-bold text-white">
            {initials || '?'}
          </div>

          <div>
            <p className="text-sm font-semibold">
              {fullName}
            </p>

            <p className="mt-1 text-xs text-[#c5d0ca]">
              {professionalTitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WelcomePanel