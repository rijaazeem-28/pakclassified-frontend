import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Searchcard({ ads }) {

    const navigate = useNavigate();

    return (

        <Container fluid className="my-4">

            {
                (!ads || ads.length === 0) ? (

                    <h4
                        className="text-center"
                        style={{
                            color: "#888",
                            marginTop: "40px",
                            fontWeight: "bold"
                        }}
                    >
                        No Items Found
                    </h4>

                ) : (

                    <Row>

                        {ads.map(item => (

                            <Col lg={6} md={6} sm={12} className="mb-4" key={item._id}>

                                <Card
                                    className="h-100 shadow-sm"
                                    style={{
                                        cursor: "pointer",
                                        border: "1px solid #ddd"
                                    }}
                                >

                                    <Card.Img
                                        variant="top"
                                        src={`http://localhost:4130/${item.Images?.[0]}`}
                                        style={{
                                            height: "240px",
                                            objectFit: "cover"
                                        }}
                                    />

                                    <Card.Body>

                                        <Card.Title
                                            style={{
                                                fontSize: "20px",
                                                fontWeight: "600",
                                                textAlign: "left"
                                            }}
                                        >
                                            {item.Title}
                                        </Card.Title>

                                        <Card.Text
                                            style={{
                                                color: "#555",
                                                fontSize: "14px",
                                                textAlign: "justify"
                                            }}
                                        >
                                            {item.Description?.slice(0, 150)}...
                                        </Card.Text>

                                        <Button
                                            variant="success"
                                            size="sm"
                                            onClick={() =>
                                                navigate(`/advertisement/${item._id}`)
                                            }
                                        >
                                            More Details
                                        </Button>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}

                    </Row>

                )
            }

        </Container>

    );
}