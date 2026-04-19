import './Menu.scss'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'

function Menu() {
  return (
    <Navbar expand="lg" className="menu-navbar">
      <Container className="menu-container">
        <Navbar.Brand href="#" className="menu-brand">
          React-Bootstrap
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />

        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="menu-nav">
            <Nav.Link href="#" className="menu-link">
              Tareas
            </Nav.Link>
            <Nav.Link href="#" className="menu-link">
              Metas
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Menu