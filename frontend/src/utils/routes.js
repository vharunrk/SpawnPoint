export const routes = {
  landing: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  resumeBuilder: '/resume-builder',
  atsAnalyzer: '/ats-analyzer',
  coverLetterStudio: '/cover-letter-studio',
  aiAssistant: '/ai-assistant',
  jobTracker: '/job-tracker',
  settings: '/settings',
}

export const appNavItems = [
  { label: 'Dashboard', path: routes.dashboard },
  { label: 'Resume Builder', path: routes.resumeBuilder },
  { label: 'ATS Analyzer', path: routes.atsAnalyzer },
  { label: 'Cover Letter Studio', path: routes.coverLetterStudio },
  { label: 'BOT Stuff', path: routes.aiAssistant },
  { label: 'Job Tracker', path: routes.jobTracker },
  { label: 'Settings', path: routes.settings },
]