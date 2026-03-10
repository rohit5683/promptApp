import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// Prompts
export const getPrompts = (params) => api.get('/prompts', { params }).then(r => r.data)
export const getPrompt = (id) => api.get(`/prompts/${id}`).then(r => r.data)
export const createPrompt = (data) => api.post('/prompts', data).then(r => r.data)
export const updatePrompt = (id, data) => api.put(`/prompts/${id}`, data).then(r => r.data)
export const deletePrompt = (id) => api.delete(`/prompts/${id}`).then(r => r.data)
export const toggleFavorite = (id) => api.patch(`/prompts/${id}/favorite`).then(r => r.data)
export const recordUsage = (id) => api.patch(`/prompts/${id}/use`).then(r => r.data)

// Categories
export const getCategories = () => api.get('/categories').then(r => r.data)
export const createCategory = (name) => api.post('/categories', { name }).then(r => r.data)

// Tags
export const getTags = () => api.get('/tags').then(r => r.data)
export const createTag = (name) => api.post('/tags', { name }).then(r => r.data)

// Collections
export const getCollections = () => api.get('/collections').then(r => r.data)
export const getCollection = (id) => api.get(`/collections/${id}`).then(r => r.data)
export const createCollection = (data) => api.post('/collections', data).then(r => r.data)
export const updateCollection = (id, data) => api.put(`/collections/${id}`, data).then(r => r.data)
export const deleteCollection = (id) => api.delete(`/collections/${id}`).then(r => r.data)
export const addPromptToCollection = (collectionId, promptId) =>
  api.post(`/collections/${collectionId}/prompts`, { promptId }).then(r => r.data)
export const removePromptFromCollection = (collectionId, promptId) =>
  api.delete(`/collections/${collectionId}/prompts/${promptId}`).then(r => r.data)
