import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { addTaskApi, getTasksApi, removeTaskApi } from '../api/taskApi'

export type Task = {
  id: string
  name: string
  description: string
  dueDate: string
}

type TaskState = {
  tasks: Task[]
  setTasks: (tasks: Task[]) => void
  fetchTasks: () => Promise<void>
  addTask: (task: Omit<Task, 'id'>) => Promise<void>
  removeTask: (id: string) => Promise<void>
}

export const useTaskStore = create<TaskState>()(
  devtools(
    (set) => ({
      tasks: [],

      setTasks: (tasks) => set({ tasks }, false, 'setTasks'),

      fetchTasks: async () => {
        const response = await getTasksApi()

        const formattedTasks = response.map((task) => ({
          id: task._id || String(task.id),
          name: task.name,
          description: task.description,
          dueDate: task.dueDate
            ? new Date(task.dueDate).toLocaleDateString('es-GT')
            : '',
        }))

        set({ tasks: formattedTasks }, false, 'fetchTasks')
      },

      addTask: async (task) => {
        const response = await addTaskApi(task)

        const newTask = {
          id: response._id || String(response.id),
          name: response.name,
          description: response.description,
          dueDate: response.dueDate
            ? new Date(response.dueDate).toLocaleDateString('es-GT')
            : '',
        }

        set((state) => ({ tasks: [...state.tasks, newTask] }), false, 'addTask')
      },

      removeTask: async (id) => {
        await removeTaskApi(id)
        set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) }), false, 'removeTask')
      },
    }),
    { name: 'task-store' },
  ),
)