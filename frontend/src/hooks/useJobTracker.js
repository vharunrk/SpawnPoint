import { useEffect, useMemo, useState } from 'react'
import {
  createJob,
  deleteJob,
  getJobs,
  updateJob,
} from '../api/jobApi.js'
import { jobStatuses } from '../utils/jobTrackerData.js'

const defaultFilters = {
  search: '',
  status: 'All',
  priority: 'All',
  workMode: 'All',
  sort: 'newest',
}

function normalize(value) {
  return String(value || '').toLowerCase().trim()
}

function apiToApplication(job) {
  return {
    id: job._id,
    company: job.company || '',
    position: job.position || '',
    location: job.location || '',
    jobUrl: job.jobUrl || '',
    salary: job.salary || '',
    jobDescription: job.jobDescription || '',
    status: job.status || 'saved',
    appliedDate: job.appliedDate || job.createdAt,
    notes: job.notes || '',
    contactName: job.contactName || '',
    contactEmail: job.contactEmail || '',
    priority: job.priority || 'Medium',
    workMode: job.workMode || 'Not specified',
    timeline: job.timeline || [],
    interviewDates: job.interviewDates || [],
    recruiter: job.recruiter || '',
    contact: job.contactEmail || '',
    attachments: job.attachments || [],
  }
}

function applicationToApi(application) {
  return {
    company: application.company,
    position: application.position,
    location: application.location,
    jobUrl: application.jobUrl,
    salary: application.salary,
    jobDescription: application.jobDescription || '',
    status: String(application.status || 'saved').toLowerCase(),

    appliedDate: application.appliedDate || null,

    notes: application.notes,

    contactName: application.contactName,
    contactEmail: application.contactEmail,

    priority: application.priority,
    workMode: application.workMode,
  }
}

export function useJobTracker() {
  const [applications, setApplications] = useState([])
  const [filters, setFilters] = useState(defaultFilters)
  const [selectedApplicationId, setSelectedApplicationId] =
    useState(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function loadJobs() {
      try {
        setLoading(true)
        setError('')

        const response = await getJobs()

        if (!response.success) {
          throw new Error(
            response.message || 'Failed to load jobs.',
          )
        }

        setApplications(
          (response.jobs || []).map(apiToApplication),
        )
      } catch (requestError) {
        console.error(
          'Failed to load jobs:',
          requestError,
        )

        setError(
          requestError.response?.data?.message ||
          requestError.message ||
          'Failed to load jobs.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadJobs()
  }, [])

  const selectedApplication = applications.find(
    (application) =>
      application.id === selectedApplicationId,
  )

  const filteredApplications = useMemo(() => {
    const search = normalize(filters.search)

    return applications
      .filter((application) => {
        const matchesSearch = search
          ? normalize(
            `${application.company} ${application.position} ${application.location}`,
          ).includes(search)
          : true

        const matchesStatus =
          filters.status === 'All' ||
          application.status === filters.status

        const matchesPriority =
          filters.priority === 'All' ||
          application.priority === filters.priority

        const matchesWorkMode =
          filters.workMode === 'All' ||
          application.workMode === filters.workMode

        return (
          matchesSearch &&
          matchesStatus &&
          matchesPriority &&
          matchesWorkMode
        )
      })
      .sort((a, b) => {
        const firstDate = new Date(
          a.appliedDate,
        ).getTime()

        const secondDate = new Date(
          b.appliedDate,
        ).getTime()

        return filters.sort === 'newest'
          ? secondDate - firstDate
          : firstDate - secondDate
      })
  }, [applications, filters])

  const groupedApplications = useMemo(
    () =>
      jobStatuses.reduce((groups, status) => {
        groups[status] =
          filteredApplications.filter(
            (application) =>
              application.status === status,
          )

        return groups
      }, {}),
    [filteredApplications],
  )

  const statistics = useMemo(() => {
    const interviews = applications.filter(
      (application) =>
        application.status === 'interview',
    ).length

    const offers = applications.filter(
      (application) =>
        application.status === 'offer',
    ).length

    const rejections = applications.filter(
      (application) =>
        application.status === 'rejected',
    ).length

    const successRate = applications.length
      ? Math.round(
        (offers / applications.length) * 100,
      )
      : 0

    return {
      applications: applications.length,
      interviews,
      offers,
      rejections,
      successRate,
    }
  }, [applications])

  function updateFilter(name, value) {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function addApplication(application) {
    try {
      setError('')

      const response = await createJob(
        applicationToApi(application),
      )

      if (!response.success) {
        throw new Error(
          response.message ||
          'Failed to create job.',
        )
      }

      const nextApplication =
        apiToApplication(response.job)

      setApplications((current) => [
        nextApplication,
        ...current,
      ])

      setIsModalOpen(false)
    } catch (requestError) {
      console.error(
        'Failed to create job:',
        requestError,
      )

      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Failed to create job.',
      )
    }
  }

  async function updateApplication(
    applicationId,
    changes,
  ) {
    setSaving(true)
    setError('')

    try {
      const currentApplication =
        applications.find(
          (application) =>
            application.id === applicationId,
        )

      if (!currentApplication) {
        throw new Error(
          'Application no longer exists.',
        )
      }

      const updatedApplication = {
        ...currentApplication,
        ...changes,
      }

      const response = await updateJob(
        applicationId,
        applicationToApi(
          updatedApplication,
        ),
      )

      if (!response.success) {
        throw new Error(
          response.message ||
          'Failed to update application.',
        )
      }

      const nextApplication =
        apiToApplication(response.job)

      setApplications((current) =>
        current.map((application) =>
          application.id === applicationId
            ? nextApplication
            : application,
        ),
      )

      return true
    } catch (requestError) {
      console.error(
        'Failed to update application:',
        requestError,
      )

      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Failed to update application.',
      )

      return false
    } finally {
      setSaving(false)
    }
  }

  async function deleteApplication(
    applicationId,
  ) {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this application?',
    )

    if (!confirmed) {
      return false
    }

    setSaving(true)
    setError('')

    try {
      const response = await deleteJob(
        applicationId,
      )

      if (!response.success) {
        throw new Error(
          response.message ||
          'Failed to delete application.',
        )
      }

      setApplications((current) =>
        current.filter(
          (application) =>
            application.id !== applicationId,
        ),
      )

      setSelectedApplicationId(null)

      return true
    } catch (requestError) {
      console.error(
        'Failed to delete application:',
        requestError,
      )

      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Failed to delete application.',
      )

      return false
    } finally {
      setSaving(false)
    }
  }

  async function moveApplication(
    applicationId,
    status,
  ) {
    const application = applications.find(
      (item) => item.id === applicationId,
    )

    if (!application) {
      return
    }

    const previousApplications =
      applications

    setApplications((current) =>
      current.map((item) =>
        item.id === applicationId
          ? { ...item, status }
          : item,
      ),
    )

    try {
      const response = await updateJob(
        applicationId,
        applicationToApi({
          ...application,
          status,
        }),
      )

      if (!response.success) {
        throw new Error(
          response.message ||
          'Failed to update application.',
        )
      }

      const nextApplication =
        apiToApplication(response.job)

      setApplications((current) =>
        current.map((item) =>
          item.id === applicationId
            ? nextApplication
            : item,
        ),
      )
    } catch (requestError) {
      console.error(
        'Failed to move application:',
        requestError,
      )

      setApplications(previousApplications)

      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Failed to update application.',
      )
    }
  }

  return {
    addApplication,
    applications,
    deleteApplication,
    error,
    filters,
    filteredApplications,
    groupedApplications,
    isModalOpen,
    loading,
    moveApplication,
    saving,
    selectedApplication,
    setIsModalOpen,
    setSelectedApplicationId,
    statistics,
    updateApplication,
    updateFilter,
  }
}