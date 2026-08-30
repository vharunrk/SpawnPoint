import { useEffect, useMemo, useState } from 'react'
import ActivityList from '../components/dashboard/ActivityList.jsx'
import QuickActionCard from '../components/dashboard/QuickActionCard.jsx'
import RecommendedStep from '../components/dashboard/RecommendedStep.jsx'
import ResumeCard from '../components/dashboard/ResumeCard.jsx'
import StatsGrid from '../components/dashboard/StatsGrid.jsx'
import WelcomePanel from '../components/dashboard/WelcomePanel.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { getResumes } from '../api/resumeApi.js'
import { routes } from '../utils/routes.js'

const quickActions = [
  {
    title: 'Create Resume',
    description:
      'Start a polished resume tailored for a new role or industry.',
    to: routes.resumeBuilder,
    accent: 'bg-[#2f7a66]',
  },
  {
    title: 'Generate Cover Letter',
    description:
      'Draft a focused letter that matches your resume and target job.',
    to: routes.aiAssistant,
    accent: 'bg-[#e86f55]',
  },
  {
    title: 'AI Resume Review',
    description:
      'Find weak sections, missing keywords, and clarity improvements.',
    to: routes.aiAssistant,
    accent: 'bg-[#6677c9]',
  },
  {
    title: 'Job Tracker',
    description:
      'Review active applications, stages, and follow-up reminders.',
    to: routes.jobTracker,
    accent: 'bg-[#c79535]',
  },
]

function calculateResumeProgress(resume) {
  if (!resume) {
    return 0
  }

  const checks = [
    Boolean(resume.personalInfo?.fullName),
    Boolean(resume.personalInfo?.professionalTitle),
    Boolean(resume.personalInfo?.email),
    Boolean(resume.personalInfo?.phone),
    Boolean(resume.summary),
    resume.education?.length > 0,
    resume.experience?.length > 0,
    resume.projects?.length > 0,
    resume.certifications?.length > 0,
    resume.skills?.technical?.length > 0,
    resume.skills?.soft?.length > 0,
    resume.languages?.length > 0,
  ]

  const completed = checks.filter(Boolean).length

  return Math.round(
    (completed / checks.length) * 100,
  )
}

function getRelativeTime(dateString) {
  if (!dateString) {
    return 'Unknown'
  }

  const date = new Date(dateString)
  const now = new Date()
  const difference = now - date

  const minutes = Math.floor(
    difference / (1000 * 60),
  )

  if (minutes < 1) {
    return 'just now'
  }

  if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? '' : 's'} ago`
  }

  const hours = Math.floor(minutes / 60)

  if (hours < 24) {
    return `${hours} hour${hours === 1 ? '' : 's'} ago`
  }

  const days = Math.floor(hours / 24)

  if (days < 7) {
    return `${days} day${days === 1 ? '' : 's'} ago`
  }

  return date.toLocaleDateString()
}

function Dashboard() {
  const { user } = useAuth()

  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadResumes() {
      try {
        setLoading(true)
        setError('')

        const response = await getResumes()

        if (!response.success) {
          throw new Error(
            response.message ||
            'Failed to load resumes.',
          )
        }

        setResumes(response.resumes || [])
      } catch (requestError) {
        console.error(
          'Failed to load dashboard resumes:',
          requestError,
        )

        setError(
          requestError.response?.data?.message ||
          requestError.message ||
          'Failed to load resumes.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadResumes()
  }, [])

  const latestResume = resumes[0] || null

  const resumeCards = useMemo(
    () =>
      resumes.map((resume) => ({
        id: resume._id,
        title: resume.title || 'Untitled Resume',
        role:
          resume.personalInfo?.professionalTitle ||
          'No professional title',
        score: calculateResumeProgress(resume),
        updated: getRelativeTime(
          resume.updatedAt,
        ),
      })),
    [resumes],
  )

  const stats = [
    {
      label: 'Total Resumes',
      value: String(resumes.length),
      helper: 'Saved in your career workspace',
      trend: 'Live',
    },
    {
      label: 'Resume Completion',
      value: `${calculateResumeProgress(latestResume)}%`,
      helper: 'Based on your latest resume',
      trend: latestResume ? 'Live' : '—',
    },
    {
      label: 'Applications Sent',
      value: '—',
      helper: 'Job Tracker integration coming next',
      trend: '—',
    },
    {
      label: 'Interview Invitations',
      value: '—',
      helper: 'Job Tracker integration coming next',
      trend: '—',
    },
  ]

  const activities = latestResume
    ? [
      {
        title: 'Resume updated',
        description: `${latestResume.title || 'Resume'} was last saved.`,
        time: getRelativeTime(
          latestResume.updatedAt,
        ),
      },
      {
        title: 'Resume created',
        description: `${latestResume.title || 'Resume'} was added to your workspace.`,
        time: getRelativeTime(
          latestResume.createdAt,
        ),
      },
    ]
    : []

  return (
    <div className="space-y-6">
      <WelcomePanel
        user={user}
        resume={
          latestResume
            ? {
              personal: {
                professionalTitle:
                  latestResume.personalInfo
                    ?.professionalTitle || '',
              },
            }
            : null
        }
      />

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
              Launch actions
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#17211d]">
              Quick actions
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <QuickActionCard
              key={action.title}
              {...action}
            />
          ))}
        </div>
      </section>

      {loading ? (
        <div className="rounded-lg border border-[#dfe6df] bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-[#53615b]">
            Loading your resumes...
          </p>
        </div>
      ) : null}

      {error ? (
        <div className="rounded-md border border-[#f2c9bf] bg-[#fff1ed] px-4 py-3 text-sm font-semibold text-[#b43d25]">
          {error}
        </div>
      ) : null}

      {!loading && !error ? (
        <>
          <StatsGrid stats={stats} />

          <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <ActivityList activities={activities} />

            <div className="space-y-6">
              <section>
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
                    Continue working
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-[#17211d]">
                    Recently edited resumes
                  </h2>
                </div>

                {resumeCards.length ? (
                  <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-1">
                    {resumeCards.map((resume) => (
                      <ResumeCard
                        key={resume.id}
                        resume={resume}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#cfdad3] bg-white p-6 text-center">
                    <p className="text-sm font-semibold text-[#17211d]">
                      You don't have a saved resume yet.
                    </p>

                    <p className="mt-2 text-sm text-[#62716a]">
                      Create your first resume to start building your career workspace.
                    </p>
                  </div>
                )}
              </section>

              <RecommendedStep
                title={
                  latestResume
                    ? 'Keep improving your resume'
                    : 'Create your first resume'
                }
                description={
                  latestResume
                    ? `Your latest resume is ${calculateResumeProgress(latestResume)}% complete. Continue filling in your sections to improve its completeness.`
                    : 'Start with the Resume Builder and save your first resume to your account.'
                }
              />
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}

export default Dashboard