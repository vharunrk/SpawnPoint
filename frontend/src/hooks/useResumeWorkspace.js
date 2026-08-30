import {
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  createCertificationEntry,
  createEducationEntry,
  createExperienceEntry,
  createProjectEntry,
  createEmptyResumeData,
  initialResumeData,
  resumeSectionIds,
} from '../utils/resumeDefaults.js'

import {
  createResume,
  deleteResume,
  getResume,
  getResumes,
  updateResume,
} from '../api/resumeApi.js'

const requiredPersonalFields = [
  'firstName',
  'lastName',
  'professionalTitle',
  'email',
  'phone',
  'summary',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const entryFactories = {
  education: createEducationEntry,
  experience: createExperienceEntry,
  projects: createProjectEntry,
  certifications: createCertificationEntry,
}

function cloneInitialData() {
  return structuredClone(initialResumeData)
}

function hasText(value) {
  return String(value || '').trim().length > 0
}

function validatePersonalInfo(personal) {
  const errors = {}

  requiredPersonalFields.forEach((field) => {
    if (!hasText(personal[field])) {
      errors[field] = 'This field is required.'
    }
  })

  if (hasText(personal.email) && !emailPattern.test(personal.email)) {
    errors.email = 'Enter a valid email address.'
  }

  return errors
}

function isEntryComplete(entry, fields) {
  return fields.every((field) => hasText(entry[field]))
}

function getSectionCompletion(data) {
  return {
    [resumeSectionIds.personal]: validatePersonalInfo(data.personal),

    [resumeSectionIds.education]: data.education.length
      ? data.education.every((entry) =>
        isEntryComplete(entry, ['school', 'degree', 'fieldOfStudy']),
      )
      : false,

    [resumeSectionIds.experience]: data.experience.length
      ? data.experience.every((entry) =>
        isEntryComplete(entry, [
          'company',
          'position',
          'responsibilities',
        ]),
      )
      : false,

    [resumeSectionIds.projects]: data.projects.length
      ? data.projects.every((entry) =>
        isEntryComplete(entry, ['name', 'description']),
      )
      : false,

    [resumeSectionIds.skills]:
      data.skills.technical.length > 0 &&
      data.skills.soft.length > 0,

    [resumeSectionIds.languages]:
      data.languages.length > 0,

    [resumeSectionIds.certifications]:
      data.certifications.length > 0,
  }
}

function resumeToApi(resume) {
  return {
    title:
      `${resume.personal.firstName} ${resume.personal.lastName}`.trim() ||
      'My Resume',

    personalInfo: {
      fullName:
        `${resume.personal.firstName} ${resume.personal.lastName}`.trim(),

      professionalTitle: resume.personal.professionalTitle,

      email: resume.personal.email,

      phone: resume.personal.phone,

      location: resume.personal.address,

      website: resume.personal.portfolio,

      linkedin: resume.personal.linkedIn,

      github: resume.personal.github,
    },

    summary: resume.personal.summary,

    experience: resume.experience,

    education: resume.education,

    skills: {
      technical: resume.skills.technical,
      soft: resume.skills.soft,
    },

    languages: resume.languages,

    projects: resume.projects,

    certifications: resume.certifications,
  }
}

function apiToResume(data) {
  const resume = createEmptyResumeData()

  const fullName =
    data.personalInfo?.fullName?.trim() || ''

  const nameParts =
    fullName.split(/\s+/).filter(Boolean)

  resume.personal = {
    ...resume.personal,

    firstName: nameParts[0] || '',

    lastName: nameParts.slice(1).join(' '),

    professionalTitle:
      data.personalInfo?.professionalTitle || '',

    email:
      data.personalInfo?.email || '',

    phone:
      data.personalInfo?.phone || '',

    linkedIn:
      data.personalInfo?.linkedin || '',

    github:
      data.personalInfo?.github || '',

    portfolio:
      data.personalInfo?.website || '',

    address:
      data.personalInfo?.location || '',

    summary:
      data.summary || '',
  }

  resume.education =
    data.education || []

  resume.experience =
    data.experience || []

  resume.projects =
    data.projects || []

  resume.certifications =
    data.certifications || []

  resume.languages =
    data.languages || []

  resume.skills = {
    technical:
      data.skills?.technical || [],

    soft:
      data.skills?.soft || [],
  }

  return resume
}

export function useResumeWorkspace() {
  const [searchParams] = useSearchParams()

  const requestedResumeId =
    searchParams.get('id')

  const [resume, setResume] = useState(
    () => createEmptyResumeData(),
  )

  const [resumeId, setResumeId] =
    useState(null)

  const [activeSection, setActiveSection] =
    useState(resumeSectionIds.personal)

  const [touchedPersonalFields, setTouchedPersonalFields] =
    useState({})

  const [previewMode, setPreviewMode] =
    useState(false)

  const [loading, setLoading] =
    useState(true)

  const [saving, setSaving] =
    useState(false)

  const [saveError, setSaveError] =
    useState('')

  const [saveSuccess, setSaveSuccess] =
    useState(false)

  useEffect(() => {
    async function loadResume() {
      try {
        setLoading(true)
        setSaveError('')

        if (!requestedResumeId) {
          setLoading(false)
          return
        }

        const response =
          await getResume(requestedResumeId)

        if (!response.success) {
          throw new Error(
            response.message ||
            'Failed to load resume.',
          )
        }

        setResumeId(
          response.resume._id,
        )

        setResume(
          apiToResume(response.resume),
        )
      } catch (error) {
        console.error(
          'Failed to load resume:',
          error,
        )

        setSaveError(
          error.response?.data?.message ||
          error.message ||
          'Failed to load resume.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadResume()
  }, [requestedResumeId])


  const personalErrors = useMemo(
    () =>
      validatePersonalInfo(
        resume.personal,
      ),
    [resume.personal],
  )

  const sectionCompletion = useMemo(() => {
    const completion =
      getSectionCompletion(resume)

    return {
      ...completion,

      [resumeSectionIds.personal]:
        Object.keys(
          completion[
          resumeSectionIds.personal
          ],
        ).length === 0,
    }
  }, [resume])

  const progress = useMemo(() => {
    const completeCount =
      Object.values(
        sectionCompletion,
      ).filter(Boolean).length

    return Math.round(
      (completeCount /
        Object.keys(sectionCompletion)
          .length) *
      100,
    )
  }, [sectionCompletion])

  function updatePersonalField(
    field,
    value,
  ) {
    setResume((current) => ({
      ...current,

      personal: {
        ...current.personal,
        [field]: value,
      },
    }))

    setSaveSuccess(false)
  }

  function markPersonalFieldTouched(
    field,
  ) {
    setTouchedPersonalFields(
      (current) => ({
        ...current,
        [field]: true,
      }),
    )
  }

  function updateEntry(
    section,
    entryId,
    field,
    value,
  ) {
    setResume((current) => ({
      ...current,

      [section]: current[
        section
      ].map((entry) =>
        entry.id === entryId
          ? {
            ...entry,
            [field]: value,
          }
          : entry,
      ),
    }))

    setSaveSuccess(false)
  }

  function addEntry(section) {
    const createEntry =
      entryFactories[section]

    setResume((current) => ({
      ...current,

      [section]: [
        ...current[section],
        createEntry(),
      ],
    }))

    setSaveSuccess(false)
  }

  function deleteEntry(
    section,
    entryId,
  ) {
    setResume((current) => ({
      ...current,

      [section]:
        current[section].filter(
          (entry) =>
            entry.id !== entryId,
        ),
    }))

    setSaveSuccess(false)
  }

  function addChip(
    group,
    value,
  ) {
    const nextValue =
      value.trim()

    if (!nextValue) {
      return
    }

    setResume((current) => {
      const list =
        group === 'languages'
          ? current.languages
          : current.skills[group]

      if (
        list.some(
          (item) =>
            item.toLowerCase() ===
            nextValue.toLowerCase(),
        )
      ) {
        return current
      }

      if (
        group === 'languages'
      ) {
        return {
          ...current,

          languages: [
            ...current.languages,
            nextValue,
          ],
        }
      }

      return {
        ...current,

        skills: {
          ...current.skills,

          [group]: [
            ...current.skills[group],
            nextValue,
          ],
        },
      }
    })

    setSaveSuccess(false)
  }

  function removeChip(
    group,
    value,
  ) {
    setResume((current) => {
      if (
        group === 'languages'
      ) {
        return {
          ...current,

          languages:
            current.languages.filter(
              (item) =>
                item !== value,
            ),
        }
      }

      return {
        ...current,

        skills: {
          ...current.skills,

          [group]:
            current.skills[group].filter(
              (item) =>
                item !== value,
            ),
        },
      }
    })

    setSaveSuccess(false)
  }

  async function removeResume() {
    if (!resumeId) {
      return
    }

    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this resume?',
    )

    if (!confirmed) {
      return
    }

    setSaving(true)
    setSaveError('')
    setSaveSuccess(false)

    try {
      const response = await deleteResume(resumeId)

      if (!response.success) {
        throw new Error(
          response.message || 'Failed to delete resume.',
        )
      }

      setResume(createEmptyResumeData())
      setResumeId(null)
      setTouchedPersonalFields({})
      setActiveSection(resumeSectionIds.personal)
      setPreviewMode(false)
      setSaveSuccess(true)
    } catch (error) {
      console.error('Failed to delete resume:', error)

      setSaveError(
        error.response?.data?.message ||
        error.message ||
        'Failed to delete resume.',
      )
    } finally {
      setSaving(false)
    }
  }

  function resetWorkspace() {
    setResume(createEmptyResumeData())
    setResumeId(null)
    setTouchedPersonalFields({})
    setActiveSection(resumeSectionIds.personal)
    setPreviewMode(false)
    setSaveError('')
    setSaveSuccess(false)
  }

  async function saveDraft() {
    setSaving(true)

    setSaveError('')

    setSaveSuccess(false)

    try {
      const payload =
        resumeToApi(resume)

      if (resumeId) {
        const response =
          await updateResume(
            resumeId,
            payload,
          )

        if (!response.success) {
          throw new Error(
            response.message ||
            'Failed to update resume.',
          )
        }
      } else {
        const response =
          await createResume(
            payload,
          )

        if (!response.success) {
          throw new Error(
            response.message ||
            'Failed to create resume.',
          )
        }

        setResumeId(
          response.resume._id,
        )
      }

      setSaveSuccess(true)

      return true
    } catch (error) {
      console.error(
        'Failed to save resume:',
        error,
      )

      setSaveError(
        error.response?.data?.message ||
        error.message ||
        'Failed to save resume.',
      )

      return false
    } finally {
      setSaving(false)
    }
  }

  return {
    activeSection,
    addChip,
    addEntry,
    deleteEntry,
    loading,
    markPersonalFieldTouched,
    personalErrors,
    previewMode,
    progress,
    removeChip,
    removeResume,
    resetWorkspace,
    resume,
    resumeId,
    saveDraft,
    saveError,
    saveSuccess,
    saving,
    sectionCompletion,
    setActiveSection,
    setPreviewMode,
    touchedPersonalFields,
    updateEntry,
    updatePersonalField,
  }
}