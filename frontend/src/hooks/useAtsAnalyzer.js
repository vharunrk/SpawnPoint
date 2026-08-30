import { useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import mammoth from 'mammoth'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const acceptedTypes = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your',
  'you', 'are', 'our', 'will', 'have', 'has', 'was', 'were',
  'been', 'being', 'their', 'they', 'them', 'into', 'about',
  'role', 'work', 'working', 'using', 'used', 'use', 'job',
  'candidate', 'candidates', 'team', 'teams', 'years', 'year',
  'experience', 'required', 'preferred', 'looking', 'strong',
  'good', 'excellent', 'ability', 'skills', 'skill', 'knowledge',
  'including', 'such', 'also', 'across', 'within', 'through',
  'which', 'who', 'what', 'where', 'when', 'how', 'more',
  'than', 'all', 'any', 'not', 'can', 'may', 'must',
])

const ACTION_VERBS = [
  'built',
  'created',
  'developed',
  'designed',
  'implemented',
  'improved',
  'increased',
  'reduced',
  'launched',
  'led',
  'managed',
  'delivered',
  'optimized',
  'automated',
  'engineered',
  'analyzed',
  'architected',
  'migrated',
  'integrated',
  'configured',
  'tested',
  'deployed',
]

const SECTION_PATTERNS = {
  summary: /\b(summary|profile|objective|professional summary)\b/i,
  experience: /\b(experience|work experience|professional experience|employment)\b/i,
  education: /\b(education|academic background|qualifications)\b/i,
  skills: /\b(skills|technical skills|core skills|technologies)\b/i,
  projects: /\b(projects|personal projects|academic projects)\b/i,
  certifications: /\b(certifications|certificates)\b/i,
}

function isAcceptedFile(file) {
  return (
    acceptedTypes.includes(file.type) ||
    /\.(pdf|docx)$/i.test(file.name)
  )
}

async function extractPdfText(file) {
  const buffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({
    data: buffer,
  }).promise

  const pages = []

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber)
    const content = await page.getTextContent()

    const text = content.items
      .map((item) => item.str)
      .join(' ')

    pages.push(text)
  }

  return pages.join('\n')
}

async function extractDocxText(file) {
  const buffer = await file.arrayBuffer()

  const result = await mammoth.extractRawText({
    arrayBuffer: buffer,
  })

  return result.value
}

async function extractText(file) {
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
    return extractPdfText(file)
  }

  return extractDocxText(file)
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^\w+#.\-/ ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function getWords(text) {
  return normalizeText(text)
    .split(' ')
    .map((word) => word.trim())
    .filter(
      (word) =>
        word.length >= 3 &&
        !STOP_WORDS.has(word) &&
        !/^\d+$/.test(word),
    )
}

function getKeywords(jobDescription) {
  const normalized = normalizeText(jobDescription)
  const words = getWords(jobDescription)

  const frequency = {}

  words.forEach((word) => {
    frequency[word] = (frequency[word] || 0) + 1
  })

  const knownTerms = [
    'javascript',
    'typescript',
    'react',
    'next.js',
    'node.js',
    'express',
    'python',
    'java',
    'c++',
    'sql',
    'mongodb',
    'postgresql',
    'aws',
    'azure',
    'docker',
    'kubernetes',
    'git',
    'figma',
    'tailwind',
    'html',
    'css',
    'rest api',
    'rest apis',
    'api',
    'machine learning',
    'artificial intelligence',
    'data analysis',
    'product management',
    'project management',
    'user research',
    'ui design',
    'ux design',
    'design systems',
    'a/b testing',
    'unit testing',
    'integration testing',
    'agile',
    'scrum',
  ]

  const detectedKnownTerms = knownTerms.filter((term) =>
    normalized.includes(term),
  )

  const frequentWords = Object.entries(frequency)
    .filter(([, count]) => count >= 1)
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word)
    .filter((word) => !detectedKnownTerms.includes(word))
    .slice(0, 25)

  return [
    ...detectedKnownTerms,
    ...frequentWords,
  ].slice(0, 35)
}

function calculateKeywordMatch(resumeText, jobDescription) {
  const resume = normalizeText(resumeText)
  const keywords = getKeywords(jobDescription)

  const matched = keywords.filter((keyword) =>
    resume.includes(keyword),
  )

  const missing = keywords.filter(
    (keyword) => !resume.includes(keyword),
  )

  const matchPercentage = keywords.length
    ? Math.round((matched.length / keywords.length) * 100)
    : 0

  return {
    keywords,
    matched,
    missing,
    matchPercentage,
  }
}

function calculateSections(resumeText) {
  const sections = {}

  Object.entries(SECTION_PATTERNS).forEach(
    ([key, pattern]) => {
      sections[key] = pattern.test(resumeText)
    },
  )

  return sections
}

function calculateActionVerbScore(resumeText) {
  const words = getWords(resumeText)

  if (!words.length) {
    return 0
  }

  const matches = words.filter((word) =>
    ACTION_VERBS.includes(word),
  ).length

  return Math.min(
    100,
    Math.round((matches / Math.max(words.length / 35, 1)) * 100),
  )
}

function calculateReadability(resumeText) {
  const sentences = resumeText
    .split(/[.!?]+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)

  const words = getWords(resumeText)

  if (!words.length) {
    return 0
  }

  const averageSentenceLength =
    words.length / Math.max(sentences.length, 1)

  if (averageSentenceLength <= 18) {
    return 95
  }

  if (averageSentenceLength <= 25) {
    return 85
  }

  if (averageSentenceLength <= 35) {
    return 72
  }

  return 58
}

function calculateFormatting(resumeText) {
  const lines = resumeText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const bulletLines = lines.filter((line) =>
    /^[-•*▪◦]/.test(line),
  )

  const checks = [
    {
      label: 'Text extraction',
      status: lines.length > 5 ? 'pass' : 'error',
      detail:
        lines.length > 5
          ? 'Resume text was extracted successfully.'
          : 'Very little text could be extracted from the document.',
    },
    {
      label: 'Section headings',
      status:
        Object.values(calculateSections(resumeText))
          .filter(Boolean).length >= 3
          ? 'pass'
          : 'warning',
      detail:
        'Conventional section headings improve ATS parsing.',
    },
    {
      label: 'Bullet points',
      status:
        bulletLines.length >= 3
          ? 'pass'
          : 'warning',
      detail:
        bulletLines.length >= 3
          ? `${bulletLines.length} bullet points detected.`
          : 'Use concise bullet points for experience and projects.',
    },
    {
      label: 'Text density',
      status:
        wordsCount(resumeText) >= 150 &&
          wordsCount(resumeText) <= 1500
          ? 'pass'
          : 'warning',
      detail:
        'Extremely short or excessively long resumes may be harder to scan.',
    },
  ]

  return checks
}

function wordsCount(text) {
  return getWords(text).length
}

function buildContentSections(resumeText, keywordMatch) {
  const sections = calculateSections(resumeText)

  const experienceScore = sections.experience
    ? keywordMatch.matchPercentage
    : 25

  const skillsScore = sections.skills
    ? Math.min(100, keywordMatch.matchPercentage + 10)
    : 20

  const summaryScore = sections.summary ? 85 : 35
  const educationScore = sections.education ? 90 : 45
  const projectsScore = sections.projects ? 85 : 55

  return [
    {
      title: 'Professional Summary',
      score: summaryScore,
      priority: summaryScore < 60 ? 'High' : 'Medium',
    },
    {
      title: 'Experience',
      score: experienceScore,
      priority: experienceScore < 60 ? 'High' : 'Medium',
    },
    {
      title: 'Education',
      score: educationScore,
      priority: 'Low',
    },
    {
      title: 'Projects',
      score: projectsScore,
      priority: projectsScore < 60 ? 'Medium' : 'Low',
    },
    {
      title: 'Skills',
      score: skillsScore,
      priority: skillsScore < 60 ? 'High' : 'Medium',
    },
  ]
}

function buildSuggestions({
  keywordMatch,
  sections,
  actionVerbScore,
  readability,
}) {
  const result = []

  if (keywordMatch.missing.length) {
    result.push({
      title: 'Add missing job keywords',
      description: `Consider naturally incorporating: ${keywordMatch.missing
        .slice(0, 6)
        .join(', ')}.`,
      impact: 'High impact',
    })
  }

  if (!sections.experience) {
    result.push({
      title: 'Add an Experience section',
      description:
        'Use a conventional Experience heading so ATS systems can identify employment history.',
      impact: 'High impact',
    })
  }

  if (!sections.skills) {
    result.push({
      title: 'Add a Skills section',
      description:
        'Create a dedicated skills section containing technologies and role-specific capabilities.',
      impact: 'High impact',
    })
  }

  if (actionVerbScore < 60) {
    result.push({
      title: 'Strengthen action verbs',
      description:
        'Start experience bullets with verbs such as built, improved, designed, automated, led, or delivered.',
      impact: 'Medium impact',
    })
  }

  if (readability < 70) {
    result.push({
      title: 'Improve readability',
      description:
        'Shorten dense sentences and turn long paragraphs into concise bullet points.',
      impact: 'Medium impact',
    })
  }

  if (!result.length) {
    result.push({
      title: 'Fine-tune keyword placement',
      description:
        'Your resume has a solid baseline. Focus on placing important keywords naturally inside relevant experience bullets.',
      impact: 'Medium impact',
    })
  }

  return result
}

function analyzeResume(resumeText, jobDescription) {
  const keywordMatch = calculateKeywordMatch(
    resumeText,
    jobDescription,
  )

  const sections = calculateSections(resumeText)
  const formatting = calculateFormatting(resumeText)
  const actionVerbScore =
    calculateActionVerbScore(resumeText)

  const readability =
    calculateReadability(resumeText)

  const sectionScores =
    buildContentSections(
      resumeText,
      keywordMatch,
    )

  const formattingScore = Math.round(
    (formatting.filter(
      (item) => item.status === 'pass',
    ).length /
      formatting.length) *
    100,
  )

  const skillsScore = sections.skills
    ? Math.min(
      100,
      keywordMatch.matchPercentage + 10,
    )
    : 20

  const overall = Math.round(
    keywordMatch.matchPercentage * 0.35 +
    formattingScore * 0.2 +
    readability * 0.15 +
    actionVerbScore * 0.1 +
    skillsScore * 0.2,
  )

  return {
    scores: [
      {
        label: 'Overall ATS Score',
        value: overall,
        helper:
          overall >= 80
            ? 'Strong ATS compatibility'
            : overall >= 60
              ? 'Good baseline with room for improvement'
              : 'Several important improvements are needed',
      },
      {
        label: 'Formatting Score',
        value: formattingScore,
        helper: 'Based on extracted document structure',
      },
      {
        label: 'Keyword Match',
        value: keywordMatch.matchPercentage,
        helper: `${keywordMatch.matched.length} of ${keywordMatch.keywords.length} detected keywords matched`,
      },
      {
        label: 'Readability',
        value: readability,
        helper: 'Based on sentence and text density',
      },
      {
        label: 'Action Verbs',
        value: actionVerbScore,
        helper: 'Strength of ownership-oriented language',
      },
      {
        label: 'Skills Match',
        value: skillsScore,
        helper: 'Presence of a dedicated skills section and job terms',
      },
    ],

    keywordGroups: {
      matched: keywordMatch.matched,
      missing: keywordMatch.missing,
      recommended: keywordMatch.missing.slice(0, 8),
    },

    formatChecks: formatting,

    contentSections: sectionScores,

    suggestions: buildSuggestions({
      keywordMatch,
      sections,
      actionVerbScore,
      readability,
    }),

    compatibilityMetrics: [
      {
        label: 'ATS Compatibility',
        value:
          overall >= 80
            ? 'High'
            : overall >= 60
              ? 'Moderate'
              : 'Low',
        detail:
          'Calculated from document structure, keywords and readability.',
      },
      {
        label: 'Recruiter Readability',
        value:
          readability >= 80
            ? 'Strong'
            : readability >= 60
              ? 'Moderate'
              : 'Needs work',
        detail:
          'Calculated from extracted text density and sentence length.',
      },
      {
        label: 'Estimated Parsing Accuracy',
        value: `${formattingScore}%`,
        detail:
          'Based on successful extraction and recognizable sections.',
      },
      {
        label: 'Keyword Coverage',
        value: `${keywordMatch.matchPercentage}%`,
        detail:
          'Percentage of detected job-description keywords found in the resume.',
      },
    ],

    comparisonRows: [
      {
        label: 'Keyword Coverage',
        current: `${keywordMatch.matched.length} matched`,
        optimized: `${keywordMatch.keywords.length} target keywords`,
      },
      {
        label: 'Missing Keywords',
        current:
          keywordMatch.missing.length
            ? keywordMatch.missing.slice(0, 5).join(', ')
            : 'None detected',
        optimized:
          'Naturally incorporate relevant missing terms',
      },
      {
        label: 'Action Language',
        current: `${actionVerbScore}/100`,
        optimized:
          'Lead experience bullets with measurable action verbs',
      },
    ],
  }
}

export function useAtsAnalyzer() {
  const [uploadedFile, setUploadedFile] =
    useState(null)

  const [resumeText, setResumeText] =
    useState('')

  const [jobDescription, setJobDescription] =
    useState('')

  const [analysis, setAnalysis] =
    useState(null)

  const [uploadProgress, setUploadProgress] =
    useState(0)

  const [fileError, setFileError] =
    useState('')

  const [analyzing, setAnalyzing] =
    useState(false)

  async function handleFile(file) {
    if (!file) {
      return
    }

    if (!isAcceptedFile(file)) {
      setFileError(
        'Please choose a PDF or DOCX file.',
      )
      return
    }

    setFileError('')
    setAnalysis(null)
    setUploadProgress(10)

    try {
      const text = await extractText(file)

      if (!text.trim()) {
        throw new Error(
          'No readable text could be extracted from this file.',
        )
      }

      setResumeText(text)

      setUploadedFile({
        name: file.name,
        size: file.size,
        type:
          file.name
            .split('.')
            .pop()
            ?.toUpperCase() || 'FILE',
        updatedAt:
          new Date().toISOString(),
      })

      setUploadProgress(100)
    } catch (error) {
      console.error(
        'Failed to extract resume:',
        error,
      )

      setUploadedFile(null)
      setResumeText('')
      setUploadProgress(0)

      setFileError(
        error.message ||
        'Failed to read the resume.',
      )
    }
  }

  function removeFile() {
    setUploadedFile(null)
    setResumeText('')
    setUploadProgress(0)
    setFileError('')
    setAnalysis(null)
  }

  function analyze() {
    if (!resumeText.trim()) {
      setFileError(
        'Upload a resume before analyzing.',
      )
      return
    }

    if (!jobDescription.trim()) {
      setFileError(
        'Enter the target job description before analyzing.',
      )
      return
    }

    setAnalyzing(true)
    setFileError('')

    try {
      const result = analyzeResume(
        resumeText,
        jobDescription,
      )

      setAnalysis(result)
    } finally {
      setAnalyzing(false)
    }
  }

  return {
    acceptedTypes,
    analysis,
    analyzing,
    analyze,
    fileError,
    handleFile,
    jobDescription,
    removeFile,
    resumeText,
    setJobDescription,
    uploadedFile,
    uploadProgress,
  }
}