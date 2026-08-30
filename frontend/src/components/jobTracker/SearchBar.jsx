function SearchBar({ value, onChange }) {
  return (
    <label className="block min-w-[220px] flex-1">
      <span className="sr-only">Search jobs</span>
      <input
        type="search"
        value={value}
        placeholder="Search company, title, or location"
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-md border border-[#cfdad3] bg-white px-3 text-sm text-[#17211d] outline-none transition placeholder:text-[#9aa8a1] focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
      />
    </label>
  )
}

export default SearchBar
