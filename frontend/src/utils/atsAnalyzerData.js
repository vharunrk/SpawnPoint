export const atsScores = [
  { label: 'Overall ATS Score', value: 78, helper: 'Strong baseline with targeted keyword gaps' },
  { label: 'Formatting Score', value: 86, helper: 'Clean structure and readable sections' },
  { label: 'Keyword Match', value: 72, helper: 'Missing several role-specific terms' },
  { label: 'Readability', value: 84, helper: 'Clear and scannable for recruiters' },
  { label: 'Action Verbs', value: 69, helper: 'Use stronger ownership language' },
  { label: 'Skills Match', value: 75, helper: 'Add priority tools from the job post' },
]

export const keywordGroups = {
  matched: ['React', 'Design Systems', 'User Research', 'Product Strategy', 'Figma'],
  missing: ['A/B Testing', 'Accessibility', 'Experimentation', 'Growth Metrics'],
  recommended: ['AI Workflows', 'Data-informed Design', 'Stakeholder Alignment', 'Conversion Rate'],
}

export const formatChecks = [
  { label: 'Margins', status: 'pass', detail: 'Standard margins detected.' },
  { label: 'Fonts', status: 'pass', detail: 'Readable, ATS-safe font style.' },
  { label: 'Headings', status: 'warning', detail: 'Some headings could be more conventional.' },
  { label: 'Bullet points', status: 'pass', detail: 'Bullets are concise and parseable.' },
  { label: 'Section order', status: 'error', detail: 'Projects appear before core experience.' },
  { label: 'Spacing', status: 'warning', detail: 'A few dense blocks may reduce scan speed.' },
]

export const contentSections = [
  {
    title: 'Professional Summary',
    score: 74,
    priority: 'Medium',
    suggestions: ['Add one target job title.', 'Mention AI product workflow experience.'],
  },
  {
    title: 'Experience',
    score: 81,
    priority: 'High',
    suggestions: ['Increase measurable outcomes.', 'Lead bullets with ownership verbs.'],
  },
  {
    title: 'Education',
    score: 88,
    priority: 'Low',
    suggestions: ['Keep this concise.', 'Add relevant coursework only if role-specific.'],
  },
  {
    title: 'Projects',
    score: 70,
    priority: 'Medium',
    suggestions: ['Add project impact metrics.', 'Include technologies used in each project.'],
  },
  {
    title: 'Skills',
    score: 76,
    priority: 'High',
    suggestions: ['Add missing keywords from the job description.', 'Group skills by category.'],
  },
]

export const suggestions = [
  {
    title: 'Use stronger action verbs',
    description: 'Replace passive phrasing with verbs like led, launched, improved, reduced, and designed.',
    impact: 'High impact',
  },
  {
    title: 'Increase measurable achievements',
    description: 'Add metrics around completion rate, conversion, cycle time, revenue, or adoption.',
    impact: 'High impact',
  },
  {
    title: 'Improve keyword density',
    description: 'Work missing job description terms into experience and skills without keyword stuffing.',
    impact: 'Medium impact',
  },
  {
    title: 'Reduce passive voice',
    description: 'Make contribution ownership clearer so recruiters can quickly understand your role.',
    impact: 'Medium impact',
  },
]

export const compatibilityMetrics = [
  { label: 'ATS Compatibility', value: 'High', detail: 'Likely to pass common screening systems.' },
  { label: 'Recruiter Readability', value: 'Strong', detail: 'Good hierarchy and short sections.' },
  { label: 'Estimated Parsing Accuracy', value: '91%', detail: 'Contact and section data should parse cleanly.' },
  { label: 'Expected Recruiter Impression', value: 'Positive', detail: 'Clear seniority, some impact gaps remain.' },
]

export const comparisonRows = [
  {
    label: 'Summary',
    current: 'Product designer with AI workflow experience.',
    optimized: 'Product Designer specializing in AI workflows, design systems, and measurable adoption outcomes.',
  },
  {
    label: 'Experience Bullet',
    current: 'Worked on onboarding improvements for resume builder.',
    optimized: 'Improved resume completion by 28% by redesigning onboarding prompts and progress cues.',
  },
  {
    label: 'Skills',
    current: 'React, Figma, Research',
    optimized: 'React, Figma, Accessibility, A/B Testing, AI Workflows, Product Strategy',
  },
]
