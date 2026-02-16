import React from 'react'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'

function Navv() {
  return (
   <div>
   <div className="bg-dark text-light text-center py-5">
      <Container>
        <h1 className="fw-bold">Welcome to Our Store</h1>
        <p className="mt-3">
          Buy quality products at the best price
        </p>
       
      </Container>
    </div>
     <Navbar expand="lg" bg="dark" variant="dark" className="shadow py-3">
      <Container>
        <Navbar.Brand href="/" className="fw-bold fs-4">
          Product
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="mx-auto">
            
          </Nav>

          <Nav>
            <Nav.Link href="/" className="mx-2">
              Home
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
   </div>
  )
}

export default Navv
