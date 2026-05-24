export type TaskApi = {
  _id?: string
  id?: number
  name: string
  description: string
  dueDate: string
}

const BASE_URL = 'http://localhost:3000'
const API_KEY = 'erick-api-2026'

export const getTasksApi = async (): Promise<TaskApi[]> => {
  const response = await fetch(`${BASE_URL}/getTasks`, {
    method: 'GET',
    headers: {
      Authorization: API_KEY,
    },
  })

  if (!response.ok) {
    throw new Error('Error al obtener tareas')
  }

  return response.json()
}

export const addTaskApi = async (
  task: Omit<TaskApi, '_id' | 'id'>
): Promise<TaskApi> => {
  const response = await fetch(`${BASE_URL}/addTask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: API_KEY,
    },
    body: JSON.stringify(task),
  })

  if (!response.ok) {
    throw new Error('Error al agregar tarea')
  }

  const data = await response.json()
  return data.task ?? data
}

export const removeTaskApi = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/removeTask/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: API_KEY,
    },
  })

  if (!response.ok) {
    throw new Error('Error al eliminar tarea')
  }
}