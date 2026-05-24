import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Spinner, Card } from "react-bootstrap";

export default function AdvertisementDetails() {

    const { id } = useParams();
    const [ad, setAd] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch(`http://localhost:4130/api/v1/ads/${id}`)
            .then(res => res.json())
            .then(data => {
                setAd(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));

    },[id]);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <Spinner animation="border" variant="success" />
            </div>
        );
    }

    return (
        <>

            <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", height: "280px", position: "relative" }}>

                <div style={{ backgroundColor: "rgba(0,0,0,0.5)", height: "100%", display: "flex", alignItems: "center" }} >

                    <Container>

                        <h1 style={{ color: "white", fontWeight: "bold", fontSize: "48px" }}>
                            Cars Details
                        </h1>

                    </Container>

                </div>

            </div>
            <Container fluid className="my-5 p-4">

                <Row>
                    <Col lg={8}>

                        <Card className="border-0">

                            <Row className="align-items-center mb-4">

                                <Col md={2}>

                                    <img
                                        src={`http://localhost:4130/${ad?.Images?.[0]}`}
                                        style={{
                                            width: "100%",
                                            height: "80px",
                                            objectFit: "cover",
                                            borderRadius: "6px"
                                        }}
                                    />

                                </Col>

                                <Col md={10}>

                                    <h2
                                        style={{
                                            fontWeight: "500",
                                            marginBottom: "8px",
                                            textAlign: "left"
                                        }}
                                    >
                                        {ad?.Title}
                                    </h2>

                                    <div
                                        style={{
                                            display: "flex",
                                            gap: "20px",
                                            color: "#666",
                                            fontSize: "15px",
                                            alignItems: "center"
                                        }}
                                    >

                                        <span>
                                             {ad?.City?.CityName}
                                        </span>

                                        <span
                                            style={{
                                                color: "#0aa06e",
                                                fontWeight: "600"
                                            }}
                                        >
                                            Rs {ad?.Price}
                                        </span>

                                    </div>

                                </Col>

                            </Row>


                            <h2
                                style={{
                                    fontWeight: "500",
                                    marginBottom: "15px",
                                    textAlign: "left"
                                }}
                            >
                                Car Description
                            </h2>

                            <p
                                style={{
                                    color: "#555",
                                    lineHeight: "30px",
                                    fontSize: "16px",
                                    textAlign: "justify"
                                }}
                            >
                                {ad?.Description}
                            </p>


                            <h2
                                style={{
                                    fontWeight: "500",
                                    marginBottom: "5px",
                                    textAlign: "left"
                                }}
                            >
                                Features
                            </h2>

                            <div
                                style={{
                                    color: "#555",
                                    lineHeight: "35px",
                                    fontSize: "16px",
                                    textAlign: "justify"
                                }}
                            >

                                {
                                    ad?.Features?.split(",").map((feature, index) => (

                                        <div key={index}>
                                            {feature}
                                        </div>

                                    ))
                                }

                            </div>

                        </Card>

                    </Col>


                    <Col lg={4}>

                        <Card className="p-3 shadow-sm" style={{ background: "#f5fff9", borderRadius: "12px" }} >

                            <h5 className="mb-3">  Advertisement Summary</h5>

                            <p> {ad?.UserId?.FullName}</p>
                            <p> {new Date(ad?.createdAt).toLocaleDateString()}</p>
                            <p> {ad?.City?.CityName}</p>
                            <p> Rs {ad?.Price}</p>
                            <p> {ad?.UserId?.Contacts}</p>

                        </Card>

                    </Col>

                </Row>

            </Container>
        </>
    );
}