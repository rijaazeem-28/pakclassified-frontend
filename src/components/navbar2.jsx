import {   Container,   Nav,   Navbar,   Button,   Dropdown,   NavDropdown} from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
import { useState, useContext } from "react";
import PostAdvertisement from "./postform";
import { CategoryContext } from "../context/categorycontext";

export default function Navbar2() {

    const [showModal, setShowModal] = useState(false);

    const { categories } = useContext(CategoryContext);

    function handleClose() {
        setShowModal(false);
    }

    function handleShow() {
        setShowModal(true);
    }

    function handleLogout() {
        localStorage.removeItem("token");
        window.location.href = "/";
    }

    const user = JSON.parse(localStorage.getItem("token"))?.user;

    return (
        <>


            <Navbar
                expand="lg"
                className="bg-light shadow-sm border-bottom py-1 w-100"
            >
                <Container fluid className="px-4">

                    <Navbar.Toggle />

                    <Navbar.Collapse>

                        <Nav
                            className="ms-auto nav-underline"
                            style={{ fontWeight: "bold" }}
                        >

                            <Dropdown align="end">

                                <Dropdown.Toggle
                                    variant="light"
                                    id="dropdown-basic"
                                    style={{
                                        border: "none",
                                        background: "transparent",
                                        padding: "0",
                                        marginRight: "10px"
                                    }}
                                >

                                    <img
                                        src={`http://localhost:4130/${user?.profileImage}`}
                                        alt=""
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            borderRadius: "50%",
                                            cursor: "pointer",
                                            objectFit: "cover"
                                        }}
                                    />

                                </Dropdown.Toggle>

                                <Dropdown.Menu>

                                    <Dropdown.Item>
                                        {user?.FullName}
                                    </Dropdown.Item>
                                    <Dropdown.Item as={NavLink} to="/profile">
                                        View Profile
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={handleLogout}>
                                        <FontAwesomeIcon icon={faSignOutAlt} className="me-2" />
                                        Logout
                                    </Dropdown.Item>

                                </Dropdown.Menu>

                            </Dropdown>

                        </Nav>

                    </Navbar.Collapse>

                </Container>
            </Navbar>



            <Navbar
                expand="lg"
                className="bg-white border-bottom w-100 shadow-sm"
            >

                <Container fluid className="px-4">

                    <Navbar.Brand
                        as={NavLink}
                        to="/"
                        className="fw-bold fs-3"
                        style={{ color: "#209c73" }}
                    >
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

                                        <NavDropdown.Item  as={NavLink} to={`/category/${item._id}`} key={item._id}  >
                                            {item.CategoryName}
                                        </NavDropdown.Item>

                                    ))
                                }

                            </NavDropdown>


                            <Nav.Link as={NavLink} to="/contact">
                                Contact
                            </Nav.Link>

                            <Button
                                style={{
                                    backgroundColor: "#209c73",
                                    border: "none",
                                    padding: "10px 18px",
                                    borderRadius: "8px",
                                    fontWeight: "600"
                                }}
                                onClick={handleShow}
                            >
                                Post Advertisement
                            </Button>

                        </Nav>

                    </Navbar.Collapse>

                </Container>

            </Navbar>


            <PostAdvertisement
                show={showModal}
                handleClose={handleClose}
            />

        </>
    );
}