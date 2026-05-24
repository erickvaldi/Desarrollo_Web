export type GoalApi = {
  _id?: string
  id?: number
  name: string
  description: string
  dueDate: string
}

const BASE_URL = 'http://localhost:3000'
const API_KEY = 'erick-api-2026'

export const getGoalsApi = async (): Promise<GoalApi[]> => {
  const response = await fetch(`${BASE_URL}/getGoals`, {
    method: 'GET',
    headers: {
      Authorization: API_KEY,
    },
  })

  if (!response.ok) {
    throw new Error('Error al obtener metas')
  }

  return response.json()
}

export const addGoalApi = async (goal: Omit<GoalApi, '_id' | 'id'>): Promise<GoalApi> => {
  const response = await fetch(`${BASE_URL}/addGoal`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: API_KEY,
    },
    body: JSON.stringify(goal),
  })

  if (!response.ok) {
    throw new Error('Error al agregar meta')
  }

  const data = await response.json()
  return data.goal ?? data
}

export const removeGoalApi = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/removeGoal/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: API_KEY,
    },
  })

  if (!response.ok) {
    throw new Error('Error al eliminar meta')
  }
}