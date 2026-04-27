import { useState } from 'react'
import './App.scss'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Modal from 'react-bootstrap/Modal'
import Menu from './components/Menu/Menu'
import Item from './components/Item/Item'
import FormTaskAndGoal from './components/Form/Form'
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton'
import { useTaskStore } from './store/taskStore'

function App() {
  const [showModal, setShowModal] = useState(false)
  const tasks = useTaskStore((state) => state.tasks)

  const handleOpenModal = () => setShowModal(true)
  const handleCloseModal = () => setShowModal(false)

  return (
    <div className="app">
      <Menu />

      <main className="app-content">
        <Container>
          <div className="mobile-button-section">
            <AddingMobileButton onClick={handleOpenModal} />
          </div>

          <Row>
            <Col xs={12} lg={6} className="desktop-form-column">
              <FormTaskAndGoal />
            </Col>

            <Col xs={12} lg={6}>
              <div className="items-wrapper">
                {tasks.length === 0 ? (
                  <p className="empty-state">No hay tareas registradas.</p>
                ) : (
                  tasks.map((task) => (
                    <Item
                      key={task.id}
                      id={task.id}
                      name={task.name}
                      description={task.description}
                      dueDate={task.dueDate}
                    />
                  ))
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </main>

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Body className="mobile-form-modal">
          <FormTaskAndGoal onSuccess={handleCloseModal} />
        </Modal.Body>
      </Modal>
    </div>
  )
}

export default App