import api from './api'

function authHeader() {
    return {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
    }
}

export async function getJobs() {
    const response = await api.get('/jobs', authHeader())
    return response.data
}

export async function getJob(id) {
    const response = await api.get(`/jobs/${id}`, authHeader())
    return response.data
}

export async function createJob(data) {
    const response = await api.post('/jobs', data, authHeader())
    return response.data
}

export async function importJob(data) {
    const response = await api.post('/jobs/import', data, authHeader())
    return response.data
}

export async function updateJob(id, data) {
    const response = await api.put(`/jobs/${id}`, data, authHeader())
    return response.data
}

export async function deleteJob(id) {
    const response = await api.delete(`/jobs/${id}`, authHeader())
    return response.data
}