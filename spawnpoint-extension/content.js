function clean(value) {
    return String(value || '')
        .replace(/\s+/g, ' ')
        .trim()
}

function firstText(selectors) {
    for (const selector of selectors) {
        const element = document.querySelector(selector)

        if (!element) {
            continue
        }

        const value = clean(
            element.innerText ||
            element.textContent ||
            element.getAttribute('content'),
        )

        if (value) {
            return value
        }
    }

    return ''
}

function metaContent(selectors) {
    for (const selector of selectors) {
        const element = document.querySelector(selector)

        if (!element) {
            continue
        }

        const value = clean(element.getAttribute('content'))

        if (value) {
            return value
        }
    }

    return ''
}

function getJsonLdJob() {
    const scripts = document.querySelectorAll(
        'script[type="application/ld+json"]',
    )

    for (const script of scripts) {
        try {
            const parsed = JSON.parse(script.textContent)

            const items = Array.isArray(parsed)
                ? parsed
                : parsed['@graph'] || [parsed]

            for (const item of items) {
                if (item['@type'] !== 'JobPosting') {
                    continue
                }

                const company =
                    typeof item.hiringOrganization === 'object'
                        ? item.hiringOrganization?.name
                        : item.hiringOrganization

                const location =
                    typeof item.jobLocation === 'object'
                        ? item.jobLocation?.address?.addressLocality ||
                        item.jobLocation?.address?.addressRegion ||
                        item.jobLocation?.address?.streetAddress ||
                        ''
                        : item.jobLocation

                let salary = ''

                if (item.baseSalary) {
                    if (typeof item.baseSalary === 'string') {
                        salary = item.baseSalary
                    } else {
                        const value = item.baseSalary.value

                        if (typeof value === 'object') {
                            salary =
                                value.value ||
                                value.minValue ||
                                value.maxValue ||
                                ''
                        } else {
                            salary = value || ''
                        }

                        if (
                            item.baseSalary.currency &&
                            salary
                        ) {
                            salary = `${item.baseSalary.currency} ${salary}`
                        }
                    }
                }

                return {
                    company: clean(company),
                    position: clean(item.title),
                    location: clean(location),
                    salary: clean(salary),
                }
            }
        } catch {
            // Ignore invalid JSON-LD blocks.
        }
    }

    return null
}

function getLinkedInJob() {
    const companyLink = document.querySelector(
        'a[href*="linkedin.com/company/"]',
    )

    const company = clean(
        companyLink?.innerText ||
        companyLink?.textContent ||
        '',
    )

    let position = ''
    let location = ''

    if (companyLink) {
        // Walk upward until we find the small job-header
        // container containing company + title + location.
        let container = companyLink.parentElement

        while (
            container &&
            container !== document.body
        ) {
            const text = clean(
                container.innerText ||
                container.textContent ||
                '',
            )

            if (
                text.length > company.length + 20 &&
                text.length < 1000
            ) {
                const lines = (
                    container.innerText || ''
                )
                    .split('\n')
                    .map(clean)
                    .filter(Boolean)

                const companyIndex =
                    lines.findIndex(
                        (line) =>
                            line === company,
                    )

                if (companyIndex !== -1) {
                    // Usually:
                    // company
                    // job title
                    // location · posted · applicants

                    position =
                        lines[companyIndex + 1] || ''

                    const locationLine =
                        lines[companyIndex + 2] || ''

                    location = clean(
                        locationLine.split('·')[0],
                    )

                    if (position) {
                        break
                    }
                }
            }

            container = container.parentElement
        }
    }

    // Fallback: find the visible title from page text.
    if (!position) {
        const bodyLines = (
            document.body?.innerText || ''
        )
            .split('\n')
            .map(clean)
            .filter(Boolean)

        const companyIndex =
            bodyLines.findIndex(
                (line) => line === company,
            )

        if (companyIndex !== -1) {
            position =
                bodyLines[companyIndex + 1] || ''

            const locationLine =
                bodyLines[companyIndex + 2] || ''

            location = clean(
                locationLine.split('·')[0],
            )
        }
    }

    const salary = firstText([
        '[class*="salary"]',
        '[class*="Salary"]',
    ])

    return {
        company,
        position: clean(position),
        location: clean(location),
        salary: clean(salary),
    }
}

function getIndeedJob() {
    return {
        company: firstText([
            '[data-testid="inlineHeader-companyName"]',
            '[data-testid="company-name"]',
            '[data-testid="jobsearch-JobInfoHeader-companyName"]',
            '[data-testid="inlineHeader-companyName"] a',
        ]),

        position: firstText([
            '[data-testid="jobsearch-JobInfoHeader-title"]',
            'h1',
        ]),

        location: firstText([
            '[data-testid="job-location"]',
            '[data-testid="inlineHeader-companyLocation"]',
        ]),

        salary: firstText([
            '[data-testid="salary-snippet"]',
            '[data-testid="jobsearch-JobMetadataHeader-item"]',
            '[class*="salary"]',
            '[class*="Salary"]',
        ]),
    }
}

function getNaukriJob() {
    const jsonLdJob = getJsonLdJob()

    let salary = ''
    let location = ''

    // Extract salary only from visible page metadata.
    const allElements = document.querySelectorAll('body *')

    for (const element of allElements) {
        if (element.children.length > 0) {
            continue
        }

        const text = clean(
            element.innerText ||
            element.textContent,
        )

        if (!text) {
            continue
        }

        const salaryMatch = text.match(
            /(?:₹\s*)?\d+(?:\.\d+)?\s*(?:-|to)\s*(?:₹\s*)?\d+(?:\.\d+)?\s*(?:lacs?|lakhs?|lpa|crore|cr)\s*(?:p\.?a\.?)?/i,
        )

        if (salaryMatch) {
            salary = salaryMatch[0]
            break
        }

        if (/not disclosed/i.test(text)) {
            salary = 'Not Disclosed'
            break
        }
    }

    // Use Naukri's actual location elements first.
    location = firstText([
        '.loc',
        '[class*="jd-header-comp-loc"]',
        '[class*="job-location"]',
        '[class*="jobLocation"]',
    ])

    // If Naukri exposes the job location through JSON-LD,
    // use that instead of scanning the job description.
    if (!location && jsonLdJob?.location) {
        location = clean(jsonLdJob.location)
    }

    return {
        company: firstText([
            '.jd-header-comp-name a',
            '.jd-header-comp-name',
            '[class*="jd-header-comp-name"] a',
        ]),

        position: firstText([
            '.jd-header-title',
            '[class*="jd-header-title"]',
            'h1',
        ]),

        location,

        salary,
    }
}

function getGenericJob() {
    return {
        company: firstText([
            '[class*="company"]',
            '[class*="Company"]',
            '[class*="employer"]',
            '[class*="Employer"]',
        ]),

        position:
            firstText([
                'h1',
                '[class*="job-title"]',
                '[class*="JobTitle"]',
                '[class*="jobTitle"]',
            ]) ||
            metaContent([
                'meta[property="og:title"]',
                'meta[name="twitter:title"]',
            ]),

        location: firstText([
            '[class*="location"]',
            '[class*="Location"]',
        ]),

        salary: firstText([
            '[class*="salary"]',
            '[class*="Salary"]',
        ]),
    }
}

function getLinkedInFallbackJob() {
    const heading = document.querySelector('h1')

    const position = clean(
        heading?.innerText ||
        '',
    )

    const pageText = clean(
        document.body?.innerText ||
        '',
    )

    let company = ''

    if (position && pageText) {
        const lines = document.body.innerText
            .split('\n')
            .map(clean)
            .filter(Boolean)

        const positionIndex = lines.findIndex(
            (line) => line === position,
        )

        if (positionIndex > 0) {
            company = lines[positionIndex - 1]
        }
    }

    return {
        company,
        position,
        location: '',
        salary: '',
    }
}

function detectSource() {
    const hostname = window.location.hostname.toLowerCase()

    if (hostname.includes('linkedin.com')) {
        return 'linkedin'
    }

    if (hostname.includes('indeed.com')) {
        return 'indeed'
    }

    if (hostname.includes('naukri.com')) {
        return 'naukri'
    }

    if (hostname.includes('glassdoor.com')) {
        return 'glassdoor'
    }

    if (hostname.includes('internshala.com')) {
        return 'internshala'
    }

    return 'other'
}

function extractJob() {
    const source = detectSource()

    let job

    if (source === 'linkedin') {
        job = getLinkedInJob()

        if (!job.company || !job.position) {
            const fallback = getLinkedInFallbackJob()

            job = {
                ...job,
                company: job.company || fallback.company,
                position: job.position || fallback.position,
                location: job.location || fallback.location,
                salary: job.salary || fallback.salary,
            }
        }
    } else if (source === 'indeed') {
        job = getIndeedJob()
    } else if (source === 'naukri') {
        job = getNaukriJob()
    } else {
        job = getGenericJob()
    }

    const jsonLdJob = getJsonLdJob()

    if (jsonLdJob && source !== 'naukri') {
        job = {
            ...jsonLdJob,
            ...Object.fromEntries(
                Object.entries(job).filter(
                    ([, value]) => value,
                ),
            ),
        }
    }
    function getJobDescription() {
        const selectors = [
            // LinkedIn
            '.jobs-description__content',
            '.jobs-description-content__text',
            '.jobs-description__container',
            '[class*="jobs-description-content"]',
            '[class*="jobs-description"]',

            // Naukri
            '.dang-inner-html',
            '[class*="dang-inner-html"]',
            '[class*="job-desc"]',
            '[class*="jobDesc"]',
            '[class*="job-description"]',
            '[class*="jobDescription"]',

            // Generic
            '[data-testid*="description"]',
            '[data-test*="description"]',
        ]

        // First try the known site selectors.
        for (const selector of selectors) {
            const elements =
                document.querySelectorAll(selector)

            for (const element of elements) {
                const text = clean(
                    element.innerText ||
                    element.textContent ||
                    '',
                )

                if (text.length >= 100) {
                    return text
                }
            }
        }

        // LinkedIn fallback:
        // Find the visible "About the job" heading
        // and extract the content around it.
        const aboutJobHeading = [
            ...document.querySelectorAll('body *'),
        ].find(
            (element) =>
                element.children.length === 0 &&
                clean(element.innerText) === 'About the job',
        )

        if (aboutJobHeading) {
            let container =
                aboutJobHeading.parentElement

            while (
                container &&
                container !== document.body
            ) {
                const text = clean(
                    container.innerText ||
                    container.textContent ||
                    '',
                )

                if (
                    text.length >= 100 &&
                    text.length <= 10000
                ) {
                    const lines = (
                        container.innerText || ''
                    )
                        .split('\n')
                        .map(clean)
                        .filter(Boolean)

                    const headingIndex =
                        lines.findIndex(
                            (line) =>
                                line === 'About the job',
                        )

                    if (headingIndex !== -1) {
                        const description =
                            lines
                                .slice(headingIndex + 1)
                                .join('\n')
                                .trim()

                        if (description.length >= 100) {
                            return description
                        }
                    }
                }

                container = container.parentElement
            }
        }

        return ''
    }
    return {
        company: clean(job.company),
        position: clean(job.position),
        location: clean(job.location),
        salary: clean(job.salary),
        jobDescription: getJobDescription(),
        source,
        jobUrl: window.location.href,
        pageTitle: document.title,
    }
}

chrome.runtime.onMessage.addListener(
    (message, sender, sendResponse) => {
        if (message.type !== 'EXTRACT_JOB') {
            return
        }

        try {
            sendResponse({
                success: true,
                job: extractJob(),
            })
        } catch (error) {
            sendResponse({
                success: false,
                message:
                    error.message ||
                    'Failed to extract job.',
            })
        }
    },
)