import { Container, Row, Col } from "react-bootstrap";
import { Check2 } from "react-bootstrap-icons";

export default function About() {

    return (

        <>

            <div
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
                    height: "300px",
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

                    <div>

                       
                        <h1
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                fontSize: "55px"
                            }}
                        >
                            About Us
                        </h1>

                    </div>

                </div>

            </div>


            <Container  className="my-5 py-2">

                <Row className="align-items-center">

                  

                    <Col lg={6} className="mb-6">

                        <Row>

                            <Col xs={6} className="mb-4">

                                <img
                                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
                                    alt=""
                                    className="img-fluid rounded"
                                    style={{ height: "220px", objectFit: "cover" }}
                                />

                            </Col>

                            <Col xs={6} className="mb-4">

                                <img
                                    src="https://images.unsplash.com/photo-1502877338535-766e1452684a"
                                    alt=""
                                    className="img-fluid rounded"
                                    style={{ height: "220px", objectFit: "cover" }}
                                />

                            </Col>

                            <Col xs={6}>

                                <img
                                    src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8"
                                    alt=""
                                    className="img-fluid rounded"
                                    style={{ height: "220px", objectFit: "cover" }}
                                />

                            </Col>

                            <Col xs={6}>

                                <img
                                    src="https://autovista24.autovistagroup.com/wp-content/uploads/sites/5/2024/05/convertible-sales-1-5-24-1024x657.jpeg"
                                    alt=""
                                    className="img-fluid rounded"
                                    style={{ height: "220px", objectFit: "cover" }}
                                />

                            </Col>

                        </Row>

                    </Col>


                    <Col lg={6}>

                        <h1
                            style={{
                                fontWeight: "bold",
                                fontSize: "40px",
                                lineHeight: "50px",
                                textAlign: "left",
                            }}
                        >
                            PakClassified is a comprehensive online platform where users can browse, buy, sell, and compare cars
                        </h1>

                        <p
                            style={{
                                color: "#555",
                                marginTop: "25px",
                                lineHeight: "30px",
                                textAlign: "justify"
                            }}
                        >
                            Welcome to PakClassified, your premier destination
                            for all things automotive in Pakistan. Our platform
                            is designed to offer a seamless experience for users
                            looking to browse, buy, sell, and compare cars.
                            Whether you are a car enthusiast or a first-time
                            buyer, PakClassified is committed to making your
                            car shopping journey smooth and hassle-free.
                        </p>

                        <div className="mt-4 " style={{textAlign:"left"}}>

                            <p>
                                <Check2 color="#10b981" size={22} /> Customer Support
                            </p>

                            <p>
                                <Check2 color="#10b981" size={22} /> Technical Assistance
                            </p>

                            <p>
                                <Check2 color="#10b981" size={22} /> Feedback and Suggestion
                            </p>

                        </div>

                    </Col>

                </Row>

            </Container>

        </>
    );
}