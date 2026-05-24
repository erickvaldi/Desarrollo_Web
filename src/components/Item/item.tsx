import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import './Item.scss'
import { useTaskStore } from '../../store/taskStore'
import { useGoalStore } from '../../store/goalStore'
import { useMenuStore } from '../../store/menuStore'

type ItemProps = {
  id: string
  name: string
  description: string
  dueDate: string
}

function Item({ id, name, description, dueDate }: ItemProps) {
  const removeTask = useTaskStore((state) => state.removeTask)
  const removeGoal = useGoalStore((state) => state.removeGoal)
  const active = useMenuStore((state) => state.menu.active)

  const handleDelete = () => {
    if (active === 'tasks') {
      removeTask(id)
    } else {
      removeGoal(id)
    }
  }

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
            onClick={handleDelete}
          >
            Eliminar
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Item