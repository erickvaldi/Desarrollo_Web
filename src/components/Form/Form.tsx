import './Form.scss'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'

function GoalForm() {
  return (
    <div className="goal-form-container">
      <Form className="goal-form">
        <Form.Group className="mb-4" controlId="goalName">
          <Form.Label className="goal-label">Nombre</Form.Label>
          <Form.Control
            type="text"
            placeholder=""
            className="goal-input"
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="goalDescription">
          <Form.Label className="goal-label">Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            placeholder=""
            className="goal-input goal-textarea"
          />
        </Form.Group>

        <Form.Group className="mb-4" controlId="goalDate">
          <Form.Label className="goal-label">Fecha de Vencimiento</Form.Label>
          <Form.Control type="date" className="goal-input" />
        </Form.Group>

        <div className="goal-button-wrapper">
          <Button className="goal-button">Agregar Meta</Button>
        </div>
      </Form>
    </div>
  )
}

export default GoalForm