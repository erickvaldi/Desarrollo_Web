import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import './Item.scss'
import { useTaskStore } from '../../store/taskStore'

type ItemProps = {
  id: number
  name: string
  description: string
  dueDate: string
}

function Item({ id, name, description, dueDate }: ItemProps) {
  const removeTask = useTaskStore((state) => state.removeTask)

  return (
    <Card className="goal-card">
      <Card.Body className="goal-card-body">
        <Card.Title className="goal-card-main-title">{name}</Card.Title>

        <Card.Text className="fw-bold goal-card-label">
          Descripción
        </Card.Text>
        <Card.Text className="goal-card-text">{description}</Card.Text>

        <Card.Text className="fw-bold goal-card-label">
          Fecha de Vencimiento
        </Card.Text>
        <Card.Text className="goal-card-text">{dueDate}</Card.Text>

        <div className="goal-card-button-wrapper">
          <Button
            className="goal-card-button"
            onClick={() => removeTask(id)}
          >
            Eliminar
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Item