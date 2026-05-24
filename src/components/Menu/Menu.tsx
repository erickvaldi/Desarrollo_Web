import './Menu.scss'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import { useMenuStore } from '../../store/menuStore'

function Menu() {
  const active = useMenuStore((state) => state.menu.active)
  const setActive = useMenuStore((state) => state.setActive)

  return (
    <Navbar expand="lg" className="menu-navbar">
      <Container className="menu-container">
        <Navbar.Brand href="#" className="menu-brand">
          React-Bootstrap
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />

        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="menu-nav">
            <Nav.Link
              href="#"
              className={`menu-link ${active === 'tasks' ? 'menu-link-active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setActive('tasks')
              }}
            >
              Tareas
            </Nav.Link>

            <Nav.Link
              href="#"
              className={`menu-link ${active === 'goals' ? 'menu-link-active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setActive('goals')
              }}
            >
              Metas
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Menu