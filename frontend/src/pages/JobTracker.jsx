import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader.jsx'
import ApplicationDetailPanel from '../components/jobTracker/ApplicationDetailPanel.jsx'
import ApplicationModal from '../components/jobTracker/ApplicationModal.jsx'
import FilterBar from '../components/jobTracker/FilterBar.jsx'
import KanbanBoard from '../components/jobTracker/KanbanBoard.jsx'
import { useJobTracker } from '../hooks/useJobTracker.js'

function JobTracker() {
  const tracker = useJobTracker()
  const navigate = useNavigate()

  function analyzeApplication(application) {
    navigate('/ats-analyzer', {
      state: {
        jobDescription: application.jobDescription || '',
        company: application.company,
        position: application.position,
      },
    })
  }

  return (
    <>
      <PageHeader
        eyebrow="Applications"
        title="Job Tracker"
        description="Track every opportunity, stage, priority, contact, and follow-up from one focused career CRM."
      />

      <div className="space-y-6">
        {tracker.loading ? (
          <div className="border border-[#dfe6df] bg-white p-6 text-center">
            <p className="text-sm font-semibold text-[#53615b]">
              Loading your applications...
            </p>
          </div>
        ) : null}

        {tracker.error ? (
          <div className="border border-[#f2c9bf] bg-[#fff1ed] px-4 py-3 text-sm font-semibold text-[#b43d25]">
            {tracker.error}
          </div>
        ) : null}

        <FilterBar
          filters={tracker.filters}
          onFilterChange={tracker.updateFilter}
          onAddApplication={() =>
            tracker.setIsModalOpen(true)
          }
        />

        <KanbanBoard
          groupedApplications={
            tracker.groupedApplications
          }
          onCardClick={
            tracker.setSelectedApplicationId
          }
          onMoveApplication={
            tracker.moveApplication
          }
        />
      </div>

      <ApplicationModal
        isOpen={tracker.isModalOpen}
        onClose={() =>
          tracker.setIsModalOpen(false)
        }
        onSubmit={tracker.addApplication}
      />

      <ApplicationDetailPanel
        application={
          tracker.selectedApplication
        }
        onClose={() =>
          tracker.setSelectedApplicationId(null)
        }
        onUpdate={tracker.updateApplication}
        onDelete={tracker.deleteApplication}
        onAnalyze={analyzeApplication}
        saving={tracker.saving}
      />
    </>
  )
}

export default JobTracker