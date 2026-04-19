import './Item.scss'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'

type ItemProps = {
  name: string
  description: string
  dueDate: string
}

function Item({ name, description, dueDate }: ItemProps) {
  return (
    <Card className="goal-card">
      <Card.Body className="goal-card-body">
        <h3 className="goal-card-title">Nombre</h3>
        <p className="goal-card-text">{name}</p>

        <h3 className="goal-card-title">Descripción</h3>
        <p className="goal-card-text">{description}</p>

        <h3 className="goal-card-title">Fecha de Vencimiento</h3>
        <p className="goal-card-text">{dueDate}</p>

        <div className="goal-card-button-wrapper">
          <Button className="goal-card-button">Eliminar</Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Item