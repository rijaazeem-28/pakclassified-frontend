import { Container, Row, Col, Form, Button } from "react-bootstrap";

import { GeoAltFill, TelephoneFill, EnvelopeFill } from "react-bootstrap-icons";

import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn } from "react-icons/fa";

import { NavLink } from "react-router-dom";

export default function Footer() {

    return (

        <footer
            style={{
                backgroundColor: "#24343f",
                color: "#bfc8ce",
                paddingTop: "70px",
                marginTop: "60px"
            }}
        >

            <Container fluid className="px-5">

                <Row className="pb-5">

                    <Col lg={3} md={6} className="mb-4">

                        <h3
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                marginBottom: "25px",
                                fontSize: "27px"

                            }}
                        >
                            Company
                        </h3>

                        <p
                            style={{
                                lineHeight: "35px",
                                fontSize: "18px",
                                textAlign: "justify"
                            }}
                        >
                            Lorem ipsum dolor sit amet,
                            consectetur adipisicing elit.
                            Nulla vitae elit libero,
                            a pharetra augue. Cras justo
                            odio, dapibus ac facilisis in,
                            egestas eget quam.
                        </p>

                    </Col>

                    <Col lg={3} md={6} className="mb-4">

                        <h3
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                marginBottom: "25px",
                                fontSize: "27px"
                            }}
                        >
                            Quick Links
                        </h3>

                        <div className="d-flex flex-column gap-3">

                            <NavLink
                                to="/about"
                                style={{
                                    color: "#bfc8ce",
                                    textDecoration: "none",
                                    fontWeight: "600"
                                }}
                            >
                                › About Us
                            </NavLink>

                            <NavLink
                                to="/contact"
                                style={{
                                    color: "#bfc8ce",
                                    textDecoration: "none",
                                    fontWeight: "600",

                                }}
                            >
                                › Contact Us
                            </NavLink>

                            <NavLink
                                to="/privacy"
                                style={{
                                    color: "#bfc8ce",
                                    textDecoration: "none",
                                    fontWeight: "600"
                                }}
                            >
                                › Privacy Policy
                            </NavLink>

                            <NavLink
                                to="/terms"
                                style={{
                                    color: "#bfc8ce",
                                    textDecoration: "none",
                                    fontWeight: "600"
                                }}
                            >
                                › Terms & Condition
                            </NavLink>

                        </div>

                    </Col>
                    <Col lg={3} md={6} className="mb-4">

                        <h3
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                marginBottom: "25px",
                                fontSize: "27px"

                            }}
                        >
                            Contact
                        </h3>

                        <div className="mb-3 d-flex align-items-center">

                            <GeoAltFill className="me-3" />

                            <span>
                                Ferozepur Road, Gulberg III, Lahore
                            </span>

                        </div>

                        <div className="mb-3 d-flex align-items-center">

                            <TelephoneFill className="me-3" />

                            <span>
                                0300 1 387 387
                            </span>

                        </div>

                        <div className="mb-4 d-flex align-items-center">

                            <EnvelopeFill className="me-3" />

                            <span>
                                evs@gmail.com
                            </span>

                        </div>
                        <div className="d-flex gap-3">

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    border: "1px solid #6c757d",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                            >
                                <FaTwitter color="white" />
                            </div>

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    border: "1px solid #6c757d",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                            >
                                <FaFacebookF color="white" />
                            </div>

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    border: "1px solid #6c757d",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                            >
                                <FaYoutube color="white" />
                            </div>

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    border: "1px solid #6c757d",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                            >
                                <FaLinkedinIn color="white" />
                            </div>

                        </div>

                    </Col>
                    <Col lg={3} md={6} className="mb-4">

                        <h3
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                marginBottom: "25px",
                                fontSize: "27px"

                            }}
                        >
                            Newsletter
                        </h3>

                        <p
                            style={{
                                lineHeight: "32px",
                                fontSize: "18px"
                            }}
                        >
                            Subscribe to our newsletter
                            for the latest updates and news.
                        </p>

                        <div
                            className="d-flex mt-4"
                            style={{
                                border: "1px solid #6c757d",
                                borderRadius: "6px",
                                overflow: "hidden"
                            }}
                        >

                            <Form.Control
                                type="email"
                                placeholder="Your email"
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    color: "white",
                                    height: "55px"
                                }}
                            />

                            <Button
                                style={{
                                    backgroundColor: "#0aa06e",
                                    border: "none",
                                    padding: "0 25px",
                                    fontWeight: "bold"
                                }}
                            >
                                SignUp
                            </Button>

                        </div>

                    </Col>

                </Row>
                <Row
                    className="py-4"
                    style={{
                        borderTop: "1px solid #495057"
                    }}
                >

                    <Col lg={6} className="mb-3 mb-lg-0">

                        <p
                            style={{
                                margin: 0,
                                fontSize: "18px"
                            }}
                        >
                            ©
                            <span
                                style={{
                                    color: "white",
                                    textDecoration: "underline",
                                    marginLeft: "5px"
                                }}
                            >
                                PakClassified
                            </span>

                            , All Right Reserved.
                            Designed By
                            <span
                                style={{
                                    color: "white",
                                    textDecoration: "underline",
                                    marginLeft: "5px"
                                }}
                            >
                                Team EVS
                            </span>
                        </p>

                    </Col>


                    <Col
                        lg={6}
                        className="d-flex justify-content-lg-end gap-4"
                    >

                        <NavLink
                            to="/"
                            style={{
                                color: "#bfc8ce",
                                textDecoration: "none"
                            }}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/cookies"
                            style={{
                                color: "#bfc8ce",
                                textDecoration: "none"
                            }}
                        >
                            Cookies
                        </NavLink>

                        <NavLink
                            to="/help"
                            style={{
                                color: "#bfc8ce",
                                textDecoration: "none"
                            }}
                        >
                            Help
                        </NavLink>

                        <NavLink
                            to="/faq"
                            style={{
                                color: "#bfc8ce",
                                textDecoration: "none"
                            }}
                        >
                            FAQs
                        </NavLink>

                    </Col>

                </Row>

            </Container>

        </footer>

    );

}