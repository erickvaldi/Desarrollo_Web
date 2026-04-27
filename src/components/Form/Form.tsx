import { useState, type FormEvent } from 'react'
import './Form.scss'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { useTaskStore } from '../../store/taskStore'

type FormTaskAndGoalProps = {
  onSuccess?: () => void
}

function FormTaskAndGoal({ onSuccess }: FormTaskAndGoalProps) {
  const addTask = useTaskStore((state) => state.addTask)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')

  const formatDate = (date: string) => {
    const [year, month, day] = date.split('-')
    return `${day}/${month}/${year}`
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name.trim() || !description.trim() || !dueDate) {
      alert('Por favor completa todos los campos.')
      return
    }

    addTask({
      name: name.trim(),
      description: description.trim(),
      dueDate: formatDate(dueDate),
    })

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
            Agregar Meta
          </Button>
        </div>
      </Form>
    </div>
  )
}

export default FormTaskAndGoal