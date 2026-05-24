import { Container, Row, Col, Form, Button } from "react-bootstrap";
import {
    GeoAltFill,
    EnvelopeFill,
    TelephoneFill
} from "react-bootstrap-icons";

import { useState } from "react";

export default function Contact() {

    const [Name, setName] = useState("");
    const [Email, setEmail] = useState("");
    const [Subject, setSubject] = useState("");
    const [Message, setMessage] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const res = await fetch(
                "http://localhost:4130/api/v1/contacts",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        Name,
                        Email,
                        Subject,
                        Message
                    })
                }
            );

            const data = await res.json();

            console.log(data);

            if (!res.ok) {

                alert(data.message || "Message failed");

                return;
            }

            alert("Message sent successfully!");

            setName("");
            setEmail("");
            setSubject("");
            setMessage("");

        }

        catch (err) {

            console.log(err);

            alert("Server Error");

        }

    }

    return (

        <>

            <div
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
                    height: "280px",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative"
                }}
            >

                <div
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: "60px"
                    }}
                >

                    <h1
                        style={{
                            color: "white",
                            fontWeight: "bold",
                            fontSize: "55px"
                        }}
                    >
                        Contact Us
                    </h1>

                </div>

            </div>


            <Container fluid className="my-5">

                <h1
                    className="text-center mb-5"
                    style={{
                        fontWeight: "bold"
                    }}
                >
                    Contact For Any Query
                </h1>


                <Row className="mb-4 p-3">

                    <Col lg={4} md={4} className="mb-3">

                        <div
                            className="d-flex align-items-center"
                            style={{
                                backgroundColor: "#eef9f2",
                                padding: "20px",
                                borderRadius: "5px"
                            }}
                        >

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    backgroundColor: "white",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "5px",
                                    marginRight: "15px"
                                }}
                            >

                                <GeoAltFill color="#10b981" />

                            </div>

                            <span>Gulberg III, Lahore</span>

                        </div>

                    </Col>


                    <Col lg={4} md={4} className="mb-3">

                        <div
                            className="d-flex align-items-center"
                            style={{
                                backgroundColor: "#eef9f2",
                                padding: "20px",
                                borderRadius: "5px"
                            }}
                        >

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    backgroundColor: "white",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "5px",
                                    marginRight: "15px"
                                }}
                            >

                                <EnvelopeFill color="#10b981" />

                            </div>

                            <span>evs@gmail.com</span>

                        </div>

                    </Col>


                    <Col lg={4} md={4} className="mb-3">

                        <div
                            className="d-flex align-items-center"
                            style={{
                                backgroundColor: "#eef9f2",
                                padding: "20px",
                                borderRadius: "5px"
                            }}
                        >

                            <div
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    backgroundColor: "white",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "5px",
                                    marginRight: "15px"
                                }}
                            >

                                <TelephoneFill color="#10b981" />

                            </div>

                            <span>0300 1 387 387</span>

                        </div>

                    </Col>

                </Row>



                <Row>

                    <Col lg={6} className="mb-4">

                        <iframe
                            title="map"
                            src="https://maps.google.com/maps?q=Lahore&t=&z=13&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="450"
                            style={{
                                border: 0,
                                marginTop: "10px"
                            }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>

                    </Col>


                    <Col lg={6}>

                        <p
                            style={{
                                color: "#555",
                                lineHeight: "30px",
                                textAlign: "justify"
                            }}
                        >
                            For any inquiries, assistance, or feedback,
                            please fill out our contact form below.
                        </p>

                        <Form onSubmit={handleSubmit}>

                            <Row>

                                <Col md={6} className="mb-3">

                                    <Form.Control
                                        type="text"
                                        placeholder="Your Name"
                                        value={Name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        style={{
                                            height: "50px"
                                        }}
                                    />

                                </Col>

                                <Col md={6} className="mb-3">

                                    <Form.Control
                                        type="email"
                                        placeholder="Your Email"
                                        value={Email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        style={{
                                            height: "50px"
                                        }}
                                    />

                                </Col>

                            </Row>

                            <Form.Group className="mb-3">

                                <Form.Control
                                    type="text"
                                    placeholder="Subject"
                                    value={Subject}
                                    onChange={(e) =>
                                        setSubject(e.target.value)
                                    }
                                    style={{
                                        height: "50px"
                                    }}
                                />

                            </Form.Group>

                            <Form.Group className="mb-3">

                                <Form.Control
                                    as="textarea"
                                    rows={6}
                                    placeholder="Leave a message here"
                                    value={Message}
                                    onChange={(e) =>
                                        setMessage(e.target.value)
                                    }
                                />

                            </Form.Group>

                            <Button
                                type="submit"
                                style={{
                                    backgroundColor: "#10b981",
                                    border: "none",
                                    width: "100%",
                                    height: "50px",
                                    fontWeight: "600"
                                }}
                            >
                                Send Message
                            </Button>

                        </Form>

                    </Col>

                </Row>

            </Container>

        </>
    );
}