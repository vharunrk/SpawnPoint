function ApplicationCard({
  application,
  onClick,
  onDragStart,
}) {
  const priorityClass = {
    High: 'text-[#a2432d]',
    Medium: 'text-[#8a5a0a]',
    Low: 'text-[#1f5f50]',
  }

  return (
    <button
      type="button"
      draggable
      onClick={onClick}
      onDragStart={(event) =>
        onDragStart(event, application.id)
      }
      className="block w-full border border-[#dfe6df] bg-white p-3.5 text-left transition hover:border-[#b9c9bf] hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#17211d]">
            {application.company}
          </p>

          <h3 className="mt-1 truncate text-sm text-[#53615b]">
            {application.position}
          </h3>
        </div>

        <span
          className={`shrink-0 text-[11px] font-semibold ${priorityClass[application.priority] ||
            'text-[#62716a]'
            }`}
        >
          {application.priority}
        </span>
      </div>

      <div className="mt-3 space-y-1 text-xs text-[#7d8a84]">
        {application.location ? (
          <p>{application.location}</p>
        ) : null}

        <p>
          Applied {formatDate(application.appliedDate)}
        </p>

        {application.salary ? (
          <p>{application.salary}</p>
        ) : null}
      </div>

      {application.notes ? (
        <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#62716a]">
          {application.notes}
        </p>
      ) : null}
    </button>
  )
}

function formatDate(value) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

export default ApplicationCard