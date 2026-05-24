import { Navbar, Nav, Container, NavDropdown, Button } from "react-bootstrap";

import { NavLink } from "react-router-dom";

import { useState, useContext } from "react";

import { CategoryContext } from "../context/categorycontext";

import Login from "./loginform";

import Signup from "./signupform";
export default function Navbar1() {
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showSignupModal, setShowSignupModal] = useState(false);
    const { categories } = useContext(CategoryContext);
    function handleLoginShow() {
        setShowLoginModal(true);
    }
    function handleLoginClose() {
        setShowLoginModal(false);
    }
    function handleSignupShow() {
        setShowSignupModal(true);
    }
    function handleSignupClose() {
        setShowSignupModal(false);
    }


    return (
        <>

            <Navbar expand="lg" className="bg-light shadow-sm border-bottom py-1 w-100"   >
                <Container fluid className="px-4">
                    <Navbar.Toggle />

                    <Navbar.Collapse>

                        <Nav className="ms-auto  nav-underline" style={{ fontWeight: "bold" }}>

                            <Nav.Link onClick={handleLoginShow}>Login</Nav.Link>
                            <Nav.Link onClick={handleSignupShow}> Signup</Nav.Link>



                        </Nav>


                    </Navbar.Collapse>

                </Container>
            </Navbar>


            <Navbar
                expand="lg"
                className="bg-white border-bottom w-100 shadow-sm"
            >
                <Container fluid className="px-4">
                    <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-3 " style={{ color: "#209c73" }}  >
                        PakClassified
                    </Navbar.Brand>


                    <Navbar.Toggle />

                    <Navbar.Collapse>

                        <Nav className="ms-auto gap-3 fw-semibold">

                            <Nav.Link as={NavLink} to="/">
                                Home
                            </Nav.Link>

                            <Nav.Link as={NavLink} to="/about">
                                About
                            </Nav.Link>

                            <NavDropdown title="Categories">

                                {
                                    categories.map((item) => (

                                        <NavDropdown.Item as={NavLink} to={`/category/${item._id}`} key={item._id}  >
                                            {item.CategoryName}
                                        </NavDropdown.Item>

                                    ))
                                }

                            </NavDropdown>
                            <Nav.Link as={NavLink} to="/contact">
                                Contact
                            </Nav.Link>
                            <Button
                                style={{ backgroundColor: "#209c73", border: "none", padding: "10px 18px", borderRadius: "8px", fontWeight: "600" }}
                                onClick={() => {
                                    alert("Create an account or login to post advertisement");
                                }}
                            >
                                Post Advertisement
                            </Button>


                        </Nav>

                    </Navbar.Collapse>

                </Container>
            </Navbar>
            <Login show={showLoginModal} handleLoginClose={handleLoginClose} />
            <Signup show={showSignupModal} handleSignupClose={handleSignupClose} />


        </>
    );
}