import PropTypes from "prop-types";
import { useContext } from "react";
import { Container, Form, InputGroup, Nav, Navbar } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import { cartContext } from "../utils/CartStore";

function Navigator({setSearch,setIsCartOpen}) {
    const {cart}=useContext(cartContext)
  return (
    <Navbar expand="lg" className="bg-primary " style={{ color: "wheat" }}>
      <Container className="text-light">
        <Navbar.Brand className="text-light">ecommerce</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link className="text-light">Home</Nav.Link>
            <Nav.Link className="text-light">products</Nav.Link>
            <Nav.Link className="text-light" onClick={()=>setIsCartOpen(true)}>
              <FaShoppingCart />
            </Nav.Link>
            <p style={{background:"red"}}>{cart.reduce((acc,ele)=>acc+ele.qty,0)}</p>
          </Nav>
        </Navbar.Collapse>
        <InputGroup >
          <InputGroup.Text id="basic-addon1">search</InputGroup.Text>
          <Form.Control
            placeholder="search"
            aria-label="Username"
            aria-describedby="basic-addon1"
            onChange={(e)=>setSearch(e.target.value)}
          />
        </InputGroup>
      </Container>
    </Navbar>
  );
}


Navigator.propTypes={
    setSearch:PropTypes.func,
    setIsCartOpen:PropTypes.func
}
export default Navigator;
