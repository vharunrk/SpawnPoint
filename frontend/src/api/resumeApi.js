import api from './api'

function authHeader() {
    return {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
    }
}

export async function getResumes() {
    const response = await api.get('/resumes', authHeader())
    return response.data
}

export async function getResume(id) {
    const response = await api.get(`/resumes/${id}`, authHeader())
    return response.data
}

export async function createResume(data) {
    const response = await api.post('/resumes', data, authHeader())
    return response.data
}

export async function updateResume(id, data) {
    const response = await api.put(`/resumes/${id}`, data, authHeader())
    return response.data
}

export async function deleteResume(id) {
    const response = await api.delete(`/resumes/${id}`, authHeader())
    return response.data
}