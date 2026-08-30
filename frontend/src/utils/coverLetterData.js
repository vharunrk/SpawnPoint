export const coverLetterTemplates = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'A polished business letter for established teams and traditional roles.',
    accent: 'bg-[#2f7a66]',
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'A crisp layout for product, design, and technology opportunities.',
    accent: 'bg-[#6677c9]',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'A warmer template for brand, content, and creative leadership roles.',
    accent: 'bg-[#e86f55]',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'A concise, ATS-friendly format with restrained visual styling.',
    accent: 'bg-[#192f2a]',
  },
  {
    id: 'internship',
    name: 'Internship',
    description: 'A strengths-forward structure for early-career applications.',
    accent: 'bg-[#c79535]',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'A senior narrative focused on scope, leadership, and outcomes.',
    accent: 'bg-[#8f5a9e]',
  },
]

export const tones = ['Confident', 'Warm', 'Concise', 'Executive', 'Creative']

export const createLetterId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`

export const createBlankLetter = () => ({
  id: createLetterId(),
  title: 'Untitled Cover Letter',
  company: '',
  hiringManager: '',
  jobTitle: '',
  tone: 'Confident',
  templateId: 'professional',
  body: '',
  closing: 'Sincerely,\nAlex Parker',
  favorite: false,
  pinned: false,
  updatedAt: new Date().toISOString(),
  history: ['Created new draft'],
})

export const initialCoverLetters = [
  {
    id: 'letter-1',
    title: 'Google Product Designer',
    company: 'Google',
    hiringManager: 'Maya Chen',
    jobTitle: 'Product Designer, AI Search',
    tone: 'Confident',
    templateId: 'modern',
    body: '# Why this role\n\nI am excited to apply for the Product Designer role because my work sits at the intersection of **AI-assisted workflows**, design systems, and measurable product outcomes.\n\n- Led end-to-end design for career tools used by high-intent job seekers\n- Partnered closely with product and engineering to ship reusable patterns\n- Improved completion rates through focused onboarding and clearer UX\n\nI would bring a practical, user-centered approach to helping teams make complex AI experiences feel trustworthy and useful.',
    closing: 'Sincerely,\nAlex Parker',
    favorite: true,
    pinned: true,
    updatedAt: '2026-07-08T10:30:00.000Z',
    history: ['Draft created', 'Portfolio language refined', 'Pinned for follow-up'],
  },
  {
    id: 'letter-2',
    title: 'Linear Senior Designer',
    company: 'Linear',
    hiringManager: 'Elena Ruiz',
    jobTitle: 'Senior Product Designer',
    tone: 'Concise',
    templateId: 'minimal',
    body: 'I admire Linear for its attention to speed, craft, and calm product workflows. My recent work has focused on turning complex career actions into clear interfaces that users can trust.\n\n**Relevant strengths** include product systems, interaction design, and cross-functional decision making.\n\nI would be excited to bring that same level of care to collaboration products used by ambitious teams.',
    closing: 'Best,\nAlex Parker',
    favorite: false,
    pinned: false,
    updatedAt: '2026-07-05T14:15:00.000Z',
    history: ['Draft duplicated from modern template', 'Edited tone to concise'],
  },
  {
    id: 'letter-3',
    title: 'Figma Collaboration Role',
    company: 'Figma',
    hiringManager: 'Hiring Team',
    jobTitle: 'Product Designer, Collaboration',
    tone: 'Warm',
    templateId: 'creative',
    body: 'Figma has shaped how modern teams think, build, and create together. I am drawn to the Collaboration role because I care deeply about tools that help people produce better work without adding friction.\n\nMy background combines user research, design systems, and product strategy for workflow-heavy products.',
    closing: 'Warmly,\nAlex Parker',
    favorite: true,
    pinned: false,
    updatedAt: '2026-07-03T09:45:00.000Z',
    history: ['Saved from wishlist role', 'Marked as favorite'],
  },
]
