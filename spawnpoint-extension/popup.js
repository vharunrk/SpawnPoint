const API_URL = 'http://localhost:5000/api/jobs/import'

const connectionSection = document.getElementById('connectionSection')
const captureSection = document.getElementById('captureSection')
const tokenInput = document.getElementById('tokenInput')
const saveTokenButton = document.getElementById('saveTokenButton')
const captureButton = document.getElementById('captureButton')
const disconnectButton = document.getElementById('disconnectButton')
const jobPreview = document.getElementById('jobPreview')
const message = document.getElementById('message')

let currentJob = null

document.addEventListener('DOMContentLoaded', initialize)

async function initialize() {
    const { token } = await chrome.storage.local.get('token')

    if (token) {
        showCapture()
    } else {
        showConnection()
    }
}

saveTokenButton.addEventListener('click', async () => {
    const token = tokenInput.value.trim()

    if (!token) {
        showMessage('Paste your SpawnPoint JWT first.')
        return
    }

    await chrome.storage.local.set({ token })

    tokenInput.value = ''

    showMessage('SpawnPoint connected.')

    showCapture()
})

disconnectButton.addEventListener('click', async () => {
    await chrome.storage.local.remove('token')

    currentJob = null

    showConnection()
})

captureButton.addEventListener('click', captureJob)

function showConnection() {
    connectionSection.hidden = false
    captureSection.hidden = true
}

async function showCapture() {
    connectionSection.hidden = true
    captureSection.hidden = false

    await extractCurrentJob()
}

async function extractCurrentJob() {
    jobPreview.innerHTML = '<p class="muted">Reading current page...</p>'

    captureButton.disabled = true

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
        })

        if (!tab?.id) {
            throw new Error('Could not access the current tab.')
        }

        const response = await chrome.tabs.sendMessage(
            tab.id,
            {
                type: 'EXTRACT_JOB',
            },
        )

        if (!response?.success) {
            throw new Error(
                response?.message || 'Could not read this page.',
            )
        }

        currentJob = response.job

        renderJob(currentJob)
    } catch (error) {
        currentJob = null

        jobPreview.innerHTML = `
      <p class="muted">
        This page could not be read automatically.
        Try refreshing the job page and opening SpawnPoint again.
      </p>
    `

        showMessage(error.message)
    }
}

function renderJob(job) {
    captureButton.disabled = !job.position

    jobPreview.innerHTML = `
    <div class="job">
      <div class="job-label">Company</div>
      <div class="job-value">${escapeHtml(job.company || 'Not detected')}</div>

      <div class="job-label">Position</div>
      <div class="job-value">${escapeHtml(job.position || 'Not detected')}</div>

      <div class="job-label">Location</div>
      <div class="job-value">${escapeHtml(job.location || 'Not detected')}</div>

      <div class="job-label">Salary</div>
      <div class="job-value">${escapeHtml(job.salary || 'Not specified')}</div>

      <div class="job-label">Job Description</div>
<div class="job-value">
    ${escapeHtml(
        job.jobDescription
            ? `${job.jobDescription.slice(0, 300)}${job.jobDescription.length > 300 ? '...' : ''}`
            : 'Not detected',
    )}
</div>
      <div class="job-label">Source</div>
      <div class="job-value">${escapeHtml(job.source)}</div>
    </div>
  `
}

async function captureJob() {
    if (!currentJob?.position) {
        showMessage('No job position was detected.')
        return
    }

    captureButton.disabled = true
    captureButton.textContent = 'Adding...'

    try {
        const { token } = await chrome.storage.local.get('token')

        if (!token) {
            throw new Error('SpawnPoint is not connected.')
        }

        const externalId = createExternalId(currentJob)

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                company: currentJob.company,
                position: currentJob.position,
                location: currentJob.location,
                salary: currentJob.salary,
                jobDescription: currentJob.jobDescription,
                jobUrl: currentJob.jobUrl,
                source: currentJob.source,
                externalId,
            }),
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
            throw new Error(
                data.message || 'Failed to import job.',
            )
        }

        if (data.duplicate) {
            showMessage('This job is already in your tracker.')
        } else {
            showMessage('Job added to SpawnPoint.')
        }
    } catch (error) {
        console.error(error)
        showMessage(error.message || 'Failed to add job.')
    } finally {
        captureButton.disabled = false
        captureButton.textContent = 'Add to Job Tracker'
    }
}

function createExternalId(job) {
    if (job.jobUrl) {
        return job.jobUrl
    }

    return `${job.source}:${job.company}:${job.position}`
        .toLowerCase()
        .replace(/\s+/g, '-')
}

function escapeHtml(value) {
    return String(value || '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;')
}

function showMessage(text) {
    message.textContent = text
}