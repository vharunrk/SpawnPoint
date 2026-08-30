function Statistics({ statistics }) {
  const items = [
    ['Applications', statistics.applications],
    ['Interviews', statistics.interviews],
    ['Offers', statistics.offers],
    ['Rejected', statistics.rejections],
    ['Success rate', `${statistics.successRate}%`],
  ]

  return (
    <section className="grid grid-cols-2 border-y border-[#dfe6df] bg-white sm:grid-cols-5">
      {items.map(([label, value], index) => (
        <div
          key={label}
          className={[
            'px-5 py-4',
            index > 0 ? 'border-l border-[#dfe6df]' : '',
          ].join(' ')}
        >
          <p className="text-xs font-medium uppercase tracking-wide text-[#7d8a84]">
            {label}
          </p>
          <p className="mt-1 text-2xl font-semibold text-[#17211d]">
            {value}
          </p>
        </div>
      ))}
    </section>
  )
}

export default Statistics