import { useState } from 'react'
import './App.scss'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Modal from 'react-bootstrap/Modal'
import Menu from './components/Menu/Menu'
import GoalForm from './components/Form/Form'
import Item from './components/Item/Item'
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton'

function App() {
  const [showModal, setShowModal] = useState(false)

  const openModal = () => setShowModal(true)
  const closeModal = () => setShowModal(false)

  return (
    <div className="app">
      <Menu />

      <main className="app-content">
        <Container>
          <div className="mobile-button-section">
            <AddingMobileButton onClick={openModal} />
          </div>

          <Row>
            <Col xs={12} lg={6} className="desktop-form-column">
              <GoalForm />
            </Col>

            <Col xs={12} lg={6}>
              <div className="items-wrapper">
                <Item
                  name="Proyecto de Curso de desarrollo web"
                  description="Elaborar una aplicación web responsive en la que se pueda llevar control de mis metas y tareas personales."
                  dueDate="31/05/2024"
                />

                <Item
                  name="Terminar de leer libro"
                  description="Finalizar mi libro de React."
                  dueDate="31/05/2024"
                />

                <Item
                  name="Subir Actividad 1"
                  description="Responder el test en el GES correspondiente a la actividad 1."
                  dueDate="31/05/2024"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </main>

      <Modal show={showModal} onHide={closeModal} centered>
        <Modal.Body className="mobile-form-modal">
          <GoalForm />
        </Modal.Body>
      </Modal>
    </div>
  )
}

export default App