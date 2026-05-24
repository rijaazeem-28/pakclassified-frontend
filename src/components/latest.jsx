import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function LatestAds() {

    const [ads, setAds] = useState([]);
    const [skip, setSkip] = useState(0);
    const [showButton, setShowButton] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {

        loadAds(0);

    }, []);

    function loadAds(skipValue) {

        fetch(`http://localhost:4130/api/v1/ads/latest?skip=${skipValue}`)

            .then(res => res.json())

            .then(data => {

                if (skipValue === 0) {
                    setAds(data);
                }

                else {
                    setAds(prev => [...prev, ...data]);
                }
              if(data.length<4){
                setShowButton(false);
              }

            });

    }

    function handleViewMore() {

        const page = skip + 4;

        setSkip(page);

        loadAds(page);

    }

    return (

        <Container fluid className="my-5 px-4">

            <h2
                className="text-center mb-4"
                style={{
                    fontWeight: "bold",
                    color: "#10b981"
                }}
            >
                Latest Posting
            </h2>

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
                                    {item.Description.slice(0, 150)}...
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

            {
                showButton && (

                    <div className="text-center">

                        <Button
                            variant="success"
                            onClick={handleViewMore}
                        >
                            View More
                        </Button>

                    </div>

                )
            }

        </Container>

    );
}