function SuggestionCard({ suggestion }) {
  return (
    <article className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#17211d]">{suggestion.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#62716a]">{suggestion.description}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#fff2d5] px-2.5 py-1 text-xs font-semibold text-[#8a5a0a]">
          {suggestion.impact}
        </span>
      </div>
    </article>
  )
}

export default SuggestionCard
