import { useState, type FormEvent } from 'react'
import './Form.scss'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { useTaskStore } from '../../store/taskStore'
import { useGoalStore } from '../../store/goalStore'
import { useMenuStore } from '../../store/menuStore'

type FormTaskAndGoalProps = {
  onSuccess?: () => void
}

function FormTaskAndGoal({ onSuccess }: FormTaskAndGoalProps) {
  const addTask = useTaskStore((state) => state.addTask)
  const addGoal = useGoalStore((state) => state.addGoal)
  const active = useMenuStore((state) => state.menu.active)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name.trim() || !description.trim() || !dueDate) {
      alert('Por favor completa todos los campos.')
      return
    }

    if (active === 'tasks') {
      await addTask({
        name: name.trim(),
        description: description.trim(),
        dueDate,
      })
    } else {
      await addGoal({
        name: name.trim(),
        description: description.trim(),
        dueDate,
      })
    }

    setName('')
    setDescription('')
    setDueDate('')

    onSuccess?.()
  }

  return (
    <div className="goal-form-container">
      <Form className="goal-form" onSubmit={handleSubmit}>
        <Form.Group className="mb-4" controlId="goalName">
          <Form.Label className="goal-label">Nombre</Form.Label>
          <Form.Control
            type="text"
            className="goal-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="goalDescription">
          <Form.Label className="goal-label">Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            className="goal-input goal-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="goalDate">
          <Form.Label className="goal-label">Fecha de Vencimiento</Form.Label>
          <Form.Control
            type="date"
            className="goal-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </Form.Group>

        <div className="goal-button-wrapper">
          <Button type="submit" className="goal-button">
            {active === 'tasks' ? 'Agregar Tarea' : 'Agregar Meta'}
          </Button>
        </div>
      </Form>
    </div>
  )
}

export default FormTaskAndGoal