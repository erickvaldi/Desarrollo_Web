import { useEffect, useState } from 'react'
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
import { useGoalStore } from './store/goalStore'
import { useMenuStore } from './store/menuStore'

function App() {
  const [showModal, setShowModal] = useState(false)

  const active = useMenuStore((state) => state.menu.active)

  const tasks = useTaskStore((state) => state.tasks)
  const fetchTasks = useTaskStore((state) => state.fetchTasks)

  const goals = useGoalStore((state) => state.goals)
  const fetchGoals = useGoalStore((state) => state.fetchGoals)

  const handleOpenModal = () => setShowModal(true)
  const handleCloseModal = () => setShowModal(false)

  useEffect(() => {
    fetchTasks()
    fetchGoals()
  }, [fetchTasks, fetchGoals])

  const itemsToShow = active === 'tasks' ? tasks : goals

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
                {itemsToShow.length === 0 ? (
                  <p className="empty-state">
                    {active === 'tasks'
                      ? 'No hay tareas registradas.'
                      : 'No hay metas registradas.'}
                  </p>
                ) : (
                  itemsToShow.map((item) => (
                    <Item
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      description={item.description}
                      dueDate={item.dueDate}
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