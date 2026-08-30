import { jobPriorities, jobStatuses, sortOptions, workModes } from '../../utils/jobTrackerData.js'
import SearchBar from './SearchBar.jsx'

function FilterBar({ filters, onFilterChange, onAddApplication }) {
  return (
    <section className="rounded-lg border border-[#dfe6df] bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <SearchBar value={filters.search} onChange={(value) => onFilterChange('search', value)} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:w-auto">
          <SelectFilter
            label="Status"
            value={filters.status}
            options={['All', ...jobStatuses]}
            onChange={(value) => onFilterChange('status', value)}
          />
          <SelectFilter
            label="Priority"
            value={filters.priority}
            options={['All', ...jobPriorities]}
            onChange={(value) => onFilterChange('priority', value)}
          />
          <SelectFilter
            label="Work mode"
            value={filters.workMode}
            options={['All', ...workModes]}
            onChange={(value) => onFilterChange('workMode', value)}
          />
          <label className="block">
            <span className="sr-only">Sort by date</span>
            <select
              value={filters.sort}
              onChange={(event) => onFilterChange('sort', event.target.value)}
              className="min-h-11 w-full rounded-md border border-[#cfdad3] bg-white px-3 text-sm font-medium text-[#24342f] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={onAddApplication}
          className="min-h-11 rounded-md bg-[#192f2a] px-4 text-sm font-semibold text-white transition hover:bg-[#0f201c]"
        >
          Add Application
        </button>
      </div>
    </section>
  )
}

function SelectFilter({ label, value, options, onChange }) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-md border border-[#cfdad3] bg-white px-3 text-sm font-medium text-[#24342f] outline-none transition focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option === 'All' ? `All ${label.toLowerCase()}` : option}
          </option>
        ))}
      </select>
    </label>
  )
}

export default FilterBar
