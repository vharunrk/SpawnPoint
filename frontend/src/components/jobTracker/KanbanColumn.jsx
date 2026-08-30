import ApplicationCard from './ApplicationCard.jsx'

function KanbanColumn({
  status,
  applications,
  onCardClick,
  onMoveApplication,
}) {
  function handleDragOver(event) {
    event.preventDefault()
  }

  function handleDrop(event) {
    event.preventDefault()

    const applicationId =
      event.dataTransfer.getData('application/id')

    if (applicationId) {
      onMoveApplication(applicationId, status)
    }
  }

  function handleDragStart(event, applicationId) {
    event.dataTransfer.setData(
      'application/id',
      applicationId,
    )

    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <section
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="min-h-[420px] border-t-2 border-[#cfdad3] bg-[#f8faf8] px-2.5 py-3"
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#24342f]">
          {status}
        </h2>

        <span className="text-xs font-medium text-[#8a978f]">
          {applications.length}
        </span>
      </div>

      <div className="space-y-2">
        {applications.map((application) => (
          <ApplicationCard
            key={application.id}
            application={application}
            onClick={() =>
              onCardClick(application.id)
            }
            onDragStart={handleDragStart}
          />
        ))}

        {!applications.length ? (
          <div className="border border-dashed border-[#d8e0da] px-3 py-8 text-center text-xs text-[#9aa8a1]">
            No applications
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default KanbanColumn