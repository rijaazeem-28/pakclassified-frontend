import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

export default function EditAdvertisement({ show, handleClose, id}) {

    const [categories, setCategories] = useState([]);
    const [cities, setCities] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();


    useEffect(() => {

        if (show && id) {

            fetch(`http://localhost:4130/api/v1/ads/${id}`)
                .then(res => res.json())
                .then(data => {

                    console.log("Advertisement Data", data);

                    reset({

                        Title: data.Title,
                        Description: data.Description,
                        Price: data.Price,
                        Features: data.Features,
                        StartsOn: data.StartsOn
                            ? data.StartsOn.split("T")[0]
                            : "",

                        EndsOn: data.EndsOn
                            ? data.EndsOn.split("T")[0]
                            : "",

                        CategoryId: data.CategoryId?._id,
                        City: data.City?._id,
                        Type: data.Type

                    });

                })
                .catch(err => console.log(err));

        }

    }, [show, id]);


    

    useEffect(() => {

        fetch("http://localhost:4130/api/v1/categories")
            .then(res => res.json())
            .then(data => {

                console.log(data);

                setCategories(data);

            })
            .catch(err => console.log(err));


        fetch("http://localhost:4130/api/v1/cities")
            .then(res => res.json())
            .then(data => {

                console.log(data);

                setCities(data);

            })
            .catch(err => console.log(err));

    }, []);



    async function handleForm(data) {

        try {

            console.log(data);

            const formData = new FormData();

            formData.append("Title", data.Title);
            formData.append("Description", data.Description);
            formData.append("Price", data.Price);
            formData.append("Features", data.Features);
            formData.append("StartsOn", data.StartsOn);
            formData.append("EndsOn", data.EndsOn);
            formData.append("CategoryId", data.CategoryId);
            formData.append("City", data.City);
            formData.append("Type", data.Type);


            if (data.Images.length > 0) {

                for (let i = 0; i < data.Images.length; i++) {

                    formData.append("Images", data.Images[i]);

                }

            }

            const res = await fetch(
                `http://localhost:4130/api/v1/ads/${id}`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            const result = await res.json();

            console.log(result);

            if (!res.ok) {

                alert("Advertisement update failed");
                return;

            }

            alert("Advertisement updated successfully");

            handleClose();

            window.location.reload();

        }
        catch (e) {

            console.log(e);

            alert("Server error");

        }

    }


    return (

        <Modal show={show} onHide={handleClose} centered size="md">

            <Modal.Header closeButton>

                <Modal.Title
                    style={{
                        color: "#10b981",
                        fontWeight: "bold"
                    }}
                >
                    Edit Advertisement
                </Modal.Title>

            </Modal.Header>


            <Modal.Body>

                <Form onSubmit={handleSubmit(handleForm)}>


                    <Form.Group className="mb-3">

                        <Form.Label>Name</Form.Label>

                        <Form.Control
                            type="text"
                            {...register("Title", {
                                required: "Name is required"
                            })}
                        />

                        {
                            errors.Title &&
                            <small className="text-danger">
                                {errors.Title.message}
                            </small>
                        }

                    </Form.Group>


                    <Form.Group className="mb-3">

                        <Form.Label>Price</Form.Label>

                        <Form.Control
                            type="number"
                            {...register("Price", {
                                required: "Price is required"
                            })}
                        />

                        {
                            errors.Price &&
                            <small className="text-danger">
                                {errors.Price.message}
                            </small>
                        }

                    </Form.Group>
                    <Form.Group className="mb-3">

                        <Form.Label>Description</Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={2}
                            {...register("Description", {
                                required: "Description is required"
                            })}
                        />

                        {
                            errors.Description &&
                            <small className="text-danger">
                                {errors.Description.message}
                            </small>
                        }

                    </Form.Group>
                    <Form.Group className="mb-3">

                        <Form.Label>Features</Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={2}
                            {...register("Features", {
                                required: "Features are required"
                            })}
                        />

                        {
                            errors.Features &&
                            <small className="text-danger">
                                {errors.Features.message}
                            </small>
                        }

                    </Form.Group>

                    <Row className="mb-3">

                        <Col>

                            <Form.Label>Starts On</Form.Label>

                            <Form.Control
                                type="date"
                                {...register("StartsOn")}
                            />

                        </Col>


                        <Col>

                            <Form.Label>Ends On</Form.Label>

                            <Form.Control
                                type="date"
                                {...register("EndsOn")}
                            />

                        </Col>

                    </Row>
                    <Row className="mb-3">

                        <Col>

                            <Form.Label>Category</Form.Label>

                            <Form.Select
                                {...register("CategoryId", {
                                    required: "Select category"
                                })}
                            >

                                <option value="">
                                    Select Category
                                </option>

                                {
                                    categories.map((item) => (

                                        <option
                                            key={item._id}
                                            value={item._id}
                                        >
                                            {item.CategoryName}
                                        </option>

                                    ))
                                }

                            </Form.Select>

                        </Col>



                        <Col>

                            <Form.Label>City Area</Form.Label>

                            <Form.Select
                                {...register("City", {
                                    required: "Select city"
                                })}
                            >

                                <option value="">
                                    Select City Area
                                </option>

                                {
                                    cities.map((item) => (

                                        <option
                                            key={item._id}
                                            value={item._id}
                                        >
                                            {item.CityName}
                                        </option>

                                    ))
                                }

                            </Form.Select>

                        </Col>



                        <Col>

                            <Form.Label>Type</Form.Label>

                            <Form.Select
                                {...register("Type", {
                                    required: "Select type"
                                })}
                            >

                                <option value="">
                                    Select Type
                                </option>

                                <option value="Car">
                                    Car
                                </option>

                                <option value="Bike">
                                    Bike
                                </option>

                                <option value="Property">
                                    Property
                                </option>

                            </Form.Select>

                        </Col>

                    </Row>

                    <Form.Group className="mb-4">

                        <Form.Label>Update Image</Form.Label>

                        <Form.Control
                            type="file"
                            multiple
                            {...register("Images")}
                        />

                    </Form.Group>


                    <div className="d-flex justify-content-end gap-2">

                        <Button
                            variant="secondary"
                            onClick={handleClose}
                        >
                            Cancel
                        </Button>

                        <Button type="submit">

                            Update Advertisement

                        </Button>

                    </div>

                </Form>

            </Modal.Body>

        </Modal>
    );
}