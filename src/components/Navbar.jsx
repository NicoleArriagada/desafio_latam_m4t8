/*
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Nav, Navbar as BsNavbar, Container } from 'react-bootstrap';
import { formatPrice } from  '../helpers/formatPrice';

const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand href="#">Pizzería Mamma Mia!</BsNavbar.Brand>
        <Nav className="ms-auto">
          <Button variant="outline-light" className="me-2">🍕 Home</Button>
          {token ? (
            <>
              <Button variant="outline-light" className="me-2">🔓 Profile</Button>
              <Button variant="outline-light" className="me-2">🔒 Logout</Button>
            </>
          ) : (
            <>
              <Button variant="outline-light" className="me-2">🔐 Login</Button>
              <Button variant="outline-light" className="me-2">🔐 Register</Button>
            </>
          )}
          <Button variant="info">🛒 Total: ${formatPrice(total)}</Button>
        </Nav>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;

// src/components/Navbar.jsx

import 'bootstrap/dist/css/bootstrap.min.css';
import { Nav, Navbar as BsNavbar, Container } from 'react-bootstrap';
import { formatPrice } from '../helpers/formatPrice';
import { Link } from "react-router-dom"; // Importamos el componente Link

const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand as={Link} to="/">Pizzería Mamma Mia!</BsNavbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">🍕 Home</Nav.Link>
          {token ? (
            <>
              <Nav.Link as={Link} to="/profile">🔓 Profile</Nav.Link>
              <Nav.Link as={Link} to="/logout">🔒 Logout</Nav.Link>
            </>
          ) : (
            <>
              <Nav.Link as={Link} to="/login">🔐 Login</Nav.Link>
              <Nav.Link as={Link} to="/register">🔐 Register</Nav.Link>
            </>
          )}
          <Nav.Link as={Link} to="/cart">🛒 Total: ${formatPrice(total)}</Nav.Link>
        </Nav>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;*/

// src/components/Navbar.jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { Nav, Navbar as BsNavbar, Container } from 'react-bootstrap';
import { formatPrice } from '../helpers/formatPrice';
import { Link } from "react-router-dom";
import { useContext } from 'react'; // Importamos el hook useContext
import { UserContext } from '../context/UserContext'; // Importamos el UserContext

const Navbar = () => {
  const total = 25000;
  const { token, logout } = useContext(UserContext); // Obtenemos el token y la función logout del contexto

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand as={Link} to="/">Pizzería Mamma Mia!</BsNavbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">🍕 Home</Nav.Link>
          {token ? (
            <>
              <Nav.Link as={Link} to="/profile">🔓 Profile</Nav.Link>
              <Nav.Link onClick={logout}>🔒 Logout</Nav.Link> {/* El botón de logout ahora ejecuta la función */}
            </>
          ) : (
            <>
              <Nav.Link as={Link} to="/login">🔐 Login</Nav.Link>
              <Nav.Link as={Link} to="/register">🔐 Register</Nav.Link>
            </>
          )}
          <Nav.Link as={Link} to="/cart">🛒 Total: ${formatPrice(total)}</Nav.Link>
        </Nav>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;