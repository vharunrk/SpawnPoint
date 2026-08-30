import { jobStatuses } from '../../utils/jobTrackerData.js'
import KanbanColumn from './KanbanColumn.jsx'

function KanbanBoard({
  groupedApplications,
  onCardClick,
  onMoveApplication,
}) {
  return (
    <section className="overflow-x-auto pb-3">
      <div className="grid min-w-[1100px] grid-cols-5 gap-3">
        {jobStatuses.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            applications={groupedApplications[status] || []}
            onCardClick={onCardClick}
            onMoveApplication={onMoveApplication}
          />
        ))}
      </div>
    </section>
  )
}

export default KanbanBoard