import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useForm } from "react-hook-form"
import { Modal } from "react-bootstrap";

function Login({ show, handleLoginClose }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    function handleForm(data) {
        fetch("http://localhost:4130/api/v1/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(data)
        }).then(res => res.json())
            .then(result => {
                if (result.token) {
                    const payload = {
                        user: result.user,
                        token: result.token
                    }
                    localStorage.setItem("token", JSON.stringify(payload));
                    alert("Login succcesful");
                    handleLoginClose();
                    window.location.href = "/";

                } else {
                    alert("Login failed");
                }
            }).catch(() => {
                alert("Server error");
            });
    }

    return (

        <Modal show={show} onHide={handleLoginClose} centered size="md">

            <Modal.Header closeButton className="text-center py-4" style={{ background: "#10b981", color: "white" }}  >
                <h4 className="mb-0 fw-bold">Login</h4>

            </Modal.Header>
            <Modal.Body>

                <Form onSubmit={handleSubmit(handleForm)}>


                    <Form.Group className="mb-3" controlId="formBasicEmail">

                        <Form.Control type="email" placeholder="Enter email" {...register("Email", { required: "Enter email" })} />
                        <Form.Text className="text-muted">
                            {
                                errors.Email && (
                                    <span className='text-danger'>{errors.Email.message}</span>
                                )
                            }
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">

                        <Form.Control type="password" placeholder="Password" {...register("Password", { required: "field required", minLength: { value: 3, message: "Minimum length is 3" }, maxLength: { value: 8, message: "Maximum 8" } })} />
                        <Form.Text className="text-muted">
                            {
                                errors.Password && (
                                    <span className='text-danger'>{errors.Password.message}</span>
                                )
                            }
                        </Form.Text>
                    </Form.Group>


                    <Form.Group></Form.Group>

                    <Button variant='primary' type="submit" className='my-3' style={{  background: "#10b981" }}>
                        Submit
                    </Button>
                </Form>

            </Modal.Body>

        </Modal>
    );

}

export default Login;