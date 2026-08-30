function SubmitButton({ children, disabled }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#192f2a] px-4 text-sm font-semibold text-white transition hover:bg-[#0f201c] disabled:cursor-not-allowed disabled:bg-[#9aa8a1]"
    >
      {children}
    </button>
  )
}

export default SubmitButton
