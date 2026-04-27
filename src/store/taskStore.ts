import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export type Task = {
  id: number
  name: string
  description: string
  dueDate: string
}

type TaskState = {
  tasks: Task[]
  addTask: (task: Omit<Task, 'id'>) => void
  removeTask: (id: number) => void
}

export const useTaskStore = create<TaskState>()(
  devtools(
    (set) => ({
      tasks: [
        {
          id: 1,
          name: 'Proyecto de Curso de desarrollo web',
          description:
            'Elaborar una aplicación web responsive en la que se pueda llevar control de mis metas y tareas personales.',
          dueDate: '31/05/2026',
        },
        {
          id: 2,
          name: 'Terminar de leer libro',
          description: 'Finalizar mi libro de React.',
          dueDate: '31/05/2026',
        },
        {
          id: 3,
          name: 'Subir Actividad 1',
          description:
            'Responder el test en el GES correspondiente a la actividad 1.',
          dueDate: '31/05/2026',
        },
      ],
      addTask: (task) =>
        set(
          (state) => ({
            tasks: [
              ...state.tasks,
              {
                id: new Date().getTime(),
                ...task,
              },
            ],
          }),
          false,
          'addTask',
        ),
      removeTask: (id) =>
        set(
          (state) => ({
            tasks: state.tasks.filter((task) => task.id !== id),
          }),
          false,
          'removeTask',
        ),
    }),
    { name: 'task-store' },
  ),
)