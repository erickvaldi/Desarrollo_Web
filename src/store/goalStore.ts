import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { addGoalApi, getGoalsApi, removeGoalApi } from '../api/goalApi'

export type goal = {
  id: string
  name: string
  description: string
  dueDate: string
}

type GoalState = {
  goals: goal[]
  setGoals: (goals: goal[]) => void
  fetchGoals: () => Promise<void>
  addGoal: (goal: Omit<goal, 'id'>) => Promise<void>
  removeGoal: (id: string) => Promise<void>
}

export const useGoalStore = create<GoalState>()(
  devtools(
    (set) => ({
      goals: [],

      setGoals: (goals) => set({ goals }, false, 'setGoals'),

      fetchGoals: async () => {
        const response = await getGoalsApi()

        const formattedGoals = response.map((goal) => ({
          id: goal._id || String(goal.id),
          name: goal.name,
          description: goal.description,
          dueDate: goal.dueDate
            ? new Date(goal.dueDate).toLocaleDateString('es-GT')
            : '',
        }))

        set({ goals: formattedGoals }, false, 'fetchGoals')
      },

      addGoal: async (goal) => {
        const response = await addGoalApi(goal)

        const newGoal = {
          id: response._id || String(response.id),
          name: response.name,
          description: response.description,
          dueDate: response.dueDate
            ? new Date(response.dueDate).toLocaleDateString('es-GT')
            : '',
        }

        set((state) => ({ goals: [...state.goals, newGoal] }), false, 'addGoal')
      },

      removeGoal: async (id) => {
        await removeGoalApi(id)
        set((state) => ({ goals: state.goals.filter((g) => g.id !== id) }), false, 'removeGoal')
      },
    }),
    { name: 'goal-store' }
  )
)