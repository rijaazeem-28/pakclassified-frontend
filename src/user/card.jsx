import { Card, Row, Col, Button } from "react-bootstrap";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import DeletePost from "./del";

import EditAdvertisement from "./edit";

export default function Card1({ item }) {

    const [showDeleteModal, setShowDeleteModal] =
        useState(false);

    const [deletedId, setDeletedId] = useState("");

    const [showEditModal, setShowEditModal] =
        useState(false);

    const [editId, setEditId] = useState("");



    function handleDeleteClose() {

        setShowDeleteModal(false);

    }

    function handleDeleteAgree(id) {

        setDeletedId(id);

        setShowDeleteModal(true);

    }



    function handleEditClose() {

        setShowEditModal(false);

    }

    function handleEditShow(id) {

        setEditId(id);

        setShowEditModal(true);

    }



    const navigate = useNavigate();



    return (

        <>

            <Card    className="shadow-sm"  style={{   borderRadius: "10px",   border: "1px solid #ddd" }} >

                <Card.Body>

                    <Row>


                        <Col lg={3}>

                            <img src={`http://localhost:4130/${item.Images?.[0]}`} alt="" style={{   width: "100%",   height: "170px", objectFit: "cover", borderRadius: "8px"}} />

                        </Col>

                        <Col lg={9}>

                            <h5 style={{     fontWeight: "bold" 
                                ,textAlign: "justify",
                            }}   >
                                {item.Title}
                            </h5>


                            <p style={{ fontSize: "14px", textAlign: "justify", color: "#555" }} >
                                {item.Description?.slice(0, 250)}...
                            </p>


                            <p
                                style={{
                                    marginBottom: "5px",
                                    textAlign: "justify",
                                }}
                            >
                                <strong>Price:</strong>{" "}
                                {item.Price}
                            </p>


                            <p
                                style={{
                                    marginBottom: "15px",
                                    textAlign: "justify",
                                }}
                            >
                                <strong>City Area:</strong>{" "}
                                {item.City?.CityName}
                            </p>



                            <div
                                style={{
                                    display: "flex",
                                    gap: "10px"
                                }}
                            >

                                <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() =>
                                        handleDeleteAgree(item._id)
                                    }
                                >
                                    Delete
                                </Button>


                                <Button
                                    variant="success"
                                    size="sm"
                                    onClick={() =>
                                        handleEditShow(item._id)
                                    }
                                >
                                    Edit
                                </Button>


                                <Button variant="primary" size="sm" onClick={() => navigate(`/advertisement/${item._id}`)}
                                >
                                    View More
                                </Button>

                            </div>

                        </Col>

                    </Row>

                </Card.Body>

            </Card>



            <DeletePost show={showDeleteModal} handleClose={handleDeleteClose} id={deletedId} />


            <EditAdvertisement show={showEditModal} handleClose={handleEditClose} id={editId} />

        </>

    );

}