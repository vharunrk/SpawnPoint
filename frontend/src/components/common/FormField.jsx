function FormField({
  id,
  label,
  type = 'text',
  value,
  error,
  placeholder,
  autoComplete,
  onChange,
  onBlur,
}) {
  const inputId = id
  const errorId = `${inputId}-error`

  return (
    <label className="block" htmlFor={inputId}>
      <span className="text-sm font-semibold text-[#24342f]">{label}</span>
      <input
        id={inputId}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className={[
          'mt-2 w-full rounded-md border bg-white px-3 py-3 text-[#17211d] outline-none transition placeholder:text-[#9aa8a1]',
          error
            ? 'border-[#c4492d] focus:border-[#c4492d] focus:ring-4 focus:ring-[#fee3da]'
            : 'border-[#cfdad3] focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]',
        ].join(' ')}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-medium text-[#b43d25]">
          {error}
        </p>
      ) : null}
    </label>
  )
}

export default FormField
