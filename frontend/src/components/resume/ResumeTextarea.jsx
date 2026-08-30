function ResumeTextarea({ id, label, value, placeholder, rows = 4, error, onChange, onBlur }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-semibold text-[#24342f]">{label}</span>
      <textarea
        id={id}
        value={value}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        onBlur={onBlur}
        onChange={(event) => onChange(event.target.value)}
        className={[
          'mt-2 w-full resize-y rounded-md border bg-white px-3 py-2.5 text-sm leading-6 text-[#17211d] outline-none transition placeholder:text-[#9aa8a1]',
          error
            ? 'border-[#c4492d] focus:border-[#c4492d] focus:ring-4 focus:ring-[#fee3da]'
            : 'border-[#cfdad3] focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]',
        ].join(' ')}
      />
      {error ? <p className="mt-2 text-sm font-medium text-[#b43d25]">{error}</p> : null}
    </label>
  )
}

export default ResumeTextarea
