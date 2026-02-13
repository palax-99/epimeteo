import { Navbar, Container, Form, FormControl, Button, Nav } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const CustomNavbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/details/${search}`);
      setSearch("");
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand style={{ cursor: "pointer", display: "flex", alignItems: "center" }} onClick={() => navigate("/")}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4052/4052984.png"
            width="35"
            height="35"
            className="d-inline-block align-top me-2"
            alt="Logo EpiMeteo"
          />
          <span>EpiMeteo</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Link to="/" className={location.pathname === "/" ? "nav-link active" : "nav-link"}>
              Home
            </Link>
            <div className={location.pathname.includes("details") ? "nav-link active" : "nav-link"}>Details</div>
          </Nav>
          <Form className="d-flex mt-3 mt-lg-0" onSubmit={handleSubmit} style={{ maxWidth: "300px" }}>
            <FormControl type="search" placeholder="Cerca città..." className="me-2" value={search} onChange={(e) => setSearch(e.target.value)} />
            <Button variant="outline-light" type="submit">
              Cerca
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
