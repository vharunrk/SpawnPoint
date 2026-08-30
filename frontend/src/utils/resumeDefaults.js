export const createId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`

export const resumeSectionIds = {
  personal: 'personal',
  education: 'education',
  experience: 'experience',
  projects: 'projects',
  skills: 'skills',
  languages: 'languages',
  certifications: 'certifications',
}

export const resumeSections = [
  { id: resumeSectionIds.personal, label: 'Personal Information' },
  { id: resumeSectionIds.education, label: 'Education' },
  { id: resumeSectionIds.experience, label: 'Experience' },
  { id: resumeSectionIds.projects, label: 'Projects' },
  { id: resumeSectionIds.skills, label: 'Skills' },
  { id: resumeSectionIds.languages, label: 'Languages' },
  { id: resumeSectionIds.certifications, label: 'Certifications' },
]

export const createEducationEntry = () => ({
  id: createId(),
  school: '',
  degree: '',
  fieldOfStudy: '',
  startDate: '',
  endDate: '',
  grade: '',
  description: '',
})

export const createExperienceEntry = () => ({
  id: createId(),
  company: '',
  position: '',
  location: '',
  startDate: '',
  endDate: '',
  currentJob: false,
  responsibilities: '',
  achievements: '',
})

export const createProjectEntry = () => ({
  id: createId(),
  name: '',
  description: '',
  technologies: '',
  githubUrl: '',
  liveUrl: '',
})

export const createCertificationEntry = () => ({
  id: createId(),
  name: '',
  issuer: '',
  date: '',
  credentialUrl: '',
})

export const initialResumeData = {
  personal: {
    firstName: 'Alex',
    lastName: 'Parker',
    professionalTitle: 'Product Designer',
    email: 'alex.parker@example.com',
    phone: '+1 415 555 0184',
    linkedIn: 'linkedin.com/in/alexparker',
    github: 'github.com/alexparker',
    portfolio: 'alexparker.design',
    address: 'San Francisco, CA',
    summary:
      'Product designer focused on AI-assisted workflows, design systems, and measurable customer outcomes.',
  },
  education: [
    {
      id: 'education-1',
      school: 'California College of the Arts',
      degree: 'BFA',
      fieldOfStudy: 'Interaction Design',
      startDate: '2016',
      endDate: '2020',
      grade: '3.8 GPA',
      description: 'Coursework in product strategy, research methods, and visual systems.',
    },
  ],
  experience: [
    {
      id: 'experience-1',
      company: 'Northstar Labs',
      position: 'Senior Product Designer',
      location: 'Remote',
      startDate: '2022',
      endDate: '',
      currentJob: true,
      responsibilities:
        'Lead design for AI career tools, partner with product and engineering, and maintain reusable UI systems.',
      achievements:
        'Improved resume completion by 28% and reduced onboarding drop-off by 16% through guided workflows.',
    },
  ],
  projects: [
    {
      id: 'project-1',
      name: 'Career Signal Dashboard',
      description:
        'A dashboard that helps job seekers prioritize resumes, applications, and interview prep.',
      technologies: 'React, Tailwind CSS, UX Research',
      githubUrl: 'github.com/alexparker/career-signal',
      liveUrl: 'career-signal.example.com',
    },
  ],
  skills: {
    technical: ['React', 'Figma', 'Design Systems', 'User Research'],
    soft: ['Stakeholder Communication', 'Workshop Facilitation', 'Product Thinking'],
  },
  languages: ['English', 'Spanish'],
  certifications: [
    {
      id: 'certification-1',
      name: 'Certified UX Professional',
      issuer: 'UX Institute',
      date: '2024',
      credentialUrl: 'uxinstitute.example.com/cert/alex',
    },
  ],
}
export const createEmptyResumeData = () => ({
  personal: {
    firstName: '',
    lastName: '',
    professionalTitle: '',
    email: '',
    phone: '',
    linkedIn: '',
    github: '',
    portfolio: '',
    address: '',
    summary: '',
  },

  education: [],

  experience: [],

  projects: [],

  skills: {
    technical: [],
    soft: [],
  },

  languages: [],

  certifications: [],
})