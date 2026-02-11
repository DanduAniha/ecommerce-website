import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function StoreNavbar() {

  // 🔹 search text state
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  // 🔥 SEARCH FUNCTIONALITY
  const handleSearch = async (e) => {
    e.preventDefault();

    if (searchText.trim() === "") return;

    try {
      // products fetch
      const res = await axios.get("https://dummyjson.com/products");
      const products = res.data.products;

      // product name match
      const foundProduct = products.find(product =>
        product.title.toLowerCase().includes(searchText.toLowerCase())
      );

      if (foundProduct) {
        // ✅ direct product page ki navigate
        navigate(`/Product/${foundProduct.id}`);
        setSearchText("");
      } else {
        alert("Product not found ❌");
      }

    } catch (error) {
      console.log("Search error:", error);
    }
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">My Store</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          </Nav>

          {/* 🔍 EXISTING SEARCH UI – JUST CONNECTED */}
          <Form className="d-flex" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Button variant="outline-success" type="submit">
              Search
            </Button>
          </Form>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default StoreNavbar;
