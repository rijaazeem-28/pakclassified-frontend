import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useForm } from "react-hook-form"
import { Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
function Signup({ show, handleSignupClose }) {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    async function handleForm(data) {

        try {

            console.log("Form data", data);

            const formData = new FormData();

            formData.append("FullName", data.FullName);
            formData.append("Email", data.Email);
            formData.append("Password", data.Password);
            formData.append("Contacts", data.Contacts);

            if (data.profileImage[0]) {

                formData.append(
                    "profileImage",
                    data.profileImage[0]
                );

            }

            const res = await fetch(

                "http://localhost:4130/api/v1/users/signup",

                {
                    method: "POST",
                    body: formData
                }

            );

            const result = await res.json();

            console.log(result);

            if (!res.ok) {

                alert(result.message || "Signup failed");

                return;

            }

            localStorage.setItem(

                "verifyEmail",

                data.Email

            );

            alert(
                "Signup successful. OTP sent to email."
            );

            handleSignupClose();

            navigate("/otp", {

                state: {

                    email: data.Email

                }

            });

        }

        catch (err) {

            console.log(err);

            alert("Server Error");

        }

    }
    return (

        <Modal show={show} onHide={handleSignupClose} centered size="md">

            <Modal.Header
                closeButton
                className="text-center py-4"
                style={{
                   background: "#10b981",
                    color: "white",

                }}
            >
                <h4 className="mb-0 fw-bold">Create Account</h4>

            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit(handleForm)}>

                    <Form.Group className="mb-3">

                        <Form.Control type="text" placeholder="Enter name" {...register("FullName", { required: "Enter fullname" })} />
                        <Form.Text className="text-muted">
                            {
                                errors.FullName && (
                                    <span className='text-danger'>{errors.FullName.message}</span>
                                )
                            }
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicEmail">

                        <Form.Control type="email" placeholder="Enter email" {...register("Email", { required: "This is feild.." })} />
                        <Form.Text className="text-muted">
                            {
                                errors.Email && (
                                    <span className='text-danger'>{errors.Email.message}</span>
                                )
                            }
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">

                        <Form.Control type="password" placeholder="Password" {...register("Password", { required: "required field", minLength: { value: 3, message: "Minimum length is 3" }, maxLength: { value: 8, message: "Maximum 8" } })} />
                        <Form.Text className="text-muted">
                            {
                                errors.Password && (
                                    <span className='text-danger'>{errors.Password.message}</span>
                                )
                            }
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3">

                        <Form.Control type="text" placeholder="Contact" {...register("Contacts")} />

                    </Form.Group>
                    <Form.Group className="mb-3 d-flex justify-content-start">

                        <Form.Control
                            type="file"
                            accept="image/*"
                            id="fileUpload"
                            style={{ display: "none" }}
                            {...register("profileImage")}
                        />

                        <label htmlFor="fileUpload" className="btn btn-primary" style={{  background: "#10b981"}}>
                            Upload Image
                        </label>

                    </Form.Group>
                    <Form.Group></Form.Group>

                    <Button variant="primary" type="submit" className='my-3' style={{  background: "#10b981" }}>
                        Submit
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );

}

export default Signup;