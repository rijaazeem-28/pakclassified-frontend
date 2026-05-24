import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function CategoryDetails() {
    const navigate = useNavigate();

    const { id } = useParams();
    const [ads, setAds] = useState([]);


    useEffect(() => {

        fetch(`http://localhost:4130/api/v1/ads/category/${id}`)
            .then(res => res.json())
            .then(data => {

                console.log(data);

                setAds(data);


            })
            .catch(err => {
                console.log(err);

            });

    }, [id]);

    return (

        <>

            <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", height: "280px", position: "relative" }}>

                <div style={{ backgroundColor: "rgba(0,0,0,0.5)", height: "100%", display: "flex", alignItems: "center" }} >

                    <Container>

                        <h1 style={{ color: "white", fontWeight: "bold", fontSize: "48px" }}>
                            Advertisements Categories
                        </h1>

                    </Container>

                </div>

            </div>


            <Container fluid className="my-5">

                <h2 className="text-center mb-5" style={{ color: "#0aa06e", fontWeight: "bold" }}>
                    {ads[0]?.CategoryId?.CategoryName}
                </h2>




                <Row>

                    {
                        ads.map((item) => (

                            <Col lg={12} className="mb-4" key={item._id}>

                                <Card className="shadow-sm border-2" style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid #dfe6e9" }} >

                                    <Row className="g-1 align-items-center">


                                        <Col md={3}>

                                            <Card.Img src={`http://localhost:4130/${item.Images[0]}`} style={{ objectFit: "cover", width: "100%", padding: "5px" }} />

                                        </Col>


                                        <Col md={9}>

                                            <Col md={9}>

                                                <Card.Body style={{ textAlign: "left", padding: "25px" }}>

                                                    <h3 style={{ color: "#0aa06e", fontWeight: "bold" }}>
                                                        {item.Title}
                                                    </h3>

                                                    <p style={{ color: "#555", fontSize: "15px", textAlign: "justify" }}>
                                                        {item.Description.slice(0, 200)}...
                                                    </p>

                                                    <Button variant="success" size="sm" onClick={() => navigate(`/advertisement/${item._id}`) } className="d-flex justify-content-center align-item-left" >
                                                        More Details
                                                    </Button>

                                                </Card.Body>

                                            </Col>

                                        </Col>

                                    </Row>

                                </Card>

                            </Col>

                        ))
                    }

                </Row>


            </Container>
        </>
    );
}