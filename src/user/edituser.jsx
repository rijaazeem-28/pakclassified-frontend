import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

export default function EditUser({ show, handleClose}) {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();



    const user = JSON.parse(localStorage.getItem("token"))?.user;



    useEffect(() => {

        if (show && user) {

            reset({

                FullName: user.FullName,

                Email: user.Email,

                Contacts: user.Contacts

            });

        }

    }, [show]);

   


    async function handleForm(data) {

        try {

            console.log(data);

            const res = await fetch(

                `http://localhost:4130/api/v1/users/${user._id}`,

                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }

            );



            const result = await res.json();

            console.log(result);



            if (!res.ok) {

                alert(result.message || "Update failed");

                return;

            }



            const oldToken =JSON.parse(localStorage.getItem("token"));



            oldToken.user.FullName = data.FullName;

            oldToken.user.Email = data.Email;

            oldToken.user.Contacts = data.Contacts;



            localStorage.setItem( "token", JSON.stringify(oldToken)  );



            alert("Profile updated successfully");

            handleClose();

            window.location.reload();

        }

        catch (error) {

            console.log(error);

            alert("Server Error");

        }

    }



    return (

        <Modal show={show}  onHide={handleClose}  centered  size="md" >

            <Modal.Header  closeButton  style={{   background: "#10b981", color: "white"}}
            >

                <Modal.Title>
                    Edit Profile
                </Modal.Title>

            </Modal.Header>




            <Modal.Body>

                <Form onSubmit={handleSubmit(handleForm)}>



                    <Form.Group className="mb-3">

                        <Form.Label>
                            Full Name
                        </Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter name"
                            {...register("FullName", {
                                required: "Enter fullname"
                            })}
                        />

                        {
                            errors.FullName && (

                                <small className="text-danger">

                                    {errors.FullName.message}

                                </small>

                            )
                        }

                    </Form.Group>





                    <Form.Group className="mb-3">

                        <Form.Label>
                            Email
                        </Form.Label>

                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            {...register("Email", {
                                required: "Enter email"
                            })}
                        />

                        {
                            errors.Email && (

                                <small className="text-danger">

                                    {errors.Email.message}

                                </small>

                            )
                        }

                    </Form.Group>





                    <Form.Group className="mb-4">

                        <Form.Label>
                            Contact Number
                        </Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Enter contact"
                            {...register("Contacts", {
                                required: "Enter contact number"
                            })}
                        />

                        {
                            errors.Contacts && (

                                <small className="text-danger">

                                    {errors.Contacts.message}

                                </small>

                            )
                        }

                    </Form.Group>





                    <div className="d-flex justify-content-end gap-2">

                        <Button
                            variant="secondary"
                            onClick={handleClose}
                        >
                            Cancel
                        </Button>



                        <Button
                            type="submit"
                            style={{
                                background: "#10b981",
                                border: "none"
                            }}
                        >
                            Update
                        </Button>

                    </div>

                </Form>

            </Modal.Body>

        </Modal>

    );

}