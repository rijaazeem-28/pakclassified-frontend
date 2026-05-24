import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useEffect, useState } from "react";
import Card1 from "./card";
import EditUser from "./edituser";
export default function User() {
    const [showEditModal, setShowEditModal] = useState(false);
    const [ads, setAds] = useState([]);

    function handleEditShow() {

        setShowEditModal(true);

    }

    function handleEditClose() {

        setShowEditModal(false);

    }

    const user =
        JSON.parse(localStorage.getItem("token"))?.user;

    const id = user?._id;

    useEffect(() => {

        if (!id) return;

        fetch(`http://localhost:4130/api/v1/ads/user/${id}`)
            .then(res => res.json())
            .then(data => {

                console.log(data);

                if (Array.isArray(data)) {

                    setAds(data);

                }

                else if (Array.isArray(data.data)) {

                    setAds(data.data);

                }

                else {

                    setAds([]);

                }

            })

            .catch(err => console.log(err));

    }, [id]);

    function handleLogout() {
        localStorage.removeItem("token");
        window.location.href = "/";
    }

    return (

        <>
            <div
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop')",

                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "250px",
                    position: "relative"
                }}
            >

                <div
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)",
                        height: "100%",
                        display: "flex",
                        alignItems: "center"
                    }}
                >

                    <Container>

                        <h1
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                fontSize: "48px"
                            }}
                        >
                            User Dashboard
                        </h1>

                    </Container>

                </div>

            </div>

            <Container fluid className="my-4 px-4">

                <Row>

                    <Col lg={3}>

                        <Card
                            className="shadow-sm border-0"
                            style={{
                                borderRadius: "10px",
                                padding: "20px"
                            }}
                        >

                            <div className="text-center">

                                <img
                                    src={`http://localhost:4130/${user?.profileImage}`}
                                    alt=""
                                    style={{
                                        width: "110px",
                                        height: "110px",
                                        borderRadius: "50%",
                                        objectFit: "cover",
                                        border: "4px solid #10b981"
                                    }}
                                />

                                <h3
                                    style={{
                                        marginTop: "15px",
                                        fontWeight: "bold",
                                        color: "#10b981"
                                    }}
                                >
                                    {user?.FullName}
                                </h3>

                            </div>


                            <div className="mt-4">

                                <p>
                                    <strong>Email:</strong>{" "}
                                    {user?.Email}
                                </p>

                                <p>
                                    <strong>Contact:</strong>{" "}
                                    {user?.Contacts}
                                </p>

                            </div>


                            <div style={{ display: "flex", gap: "10px" }} >

                                <Button
                                    variant="success"
                                    size="sm"
                                    onClick={handleEditShow}
                                >
                                    Edit Info
                                </Button>


                                <Button variant="primary" size="sm" onClick={handleLogout}
                                >
                                    Logout
                                </Button>

                            </div>

                        </Card>

                    </Col>


                    <Col lg={9}>

                        <Card
                            className="shadow-sm border-0 p-3"
                            style={{
                                borderRadius: "10px"
                            }}
                        >

                            <h3
                                style={{
                                    color: "#10b981",
                                    fontWeight: "bold",
                                    marginBottom: "20px"
                                }}
                            >
                                Posted Advertisements
                            </h3>


                            {
                                ads.map((item) => (

                                    <div
                                        key={item._id}
                                        className="mb-4"
                                    >

                                        <Card1 item={item} />

                                    </div>

                                ))
                            }

                        </Card>

                    </Col>

                </Row>

            </Container>
            <EditUser
                show={showEditModal}
                handleClose={handleEditClose}
            />
        </>

    );

}