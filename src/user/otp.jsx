import { useState } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

export default function VerifyOtp() {

    const navigate = useNavigate();

    const location = useLocation();
    const email =
        location.state?.email ||
        localStorage.getItem("verifyEmail");
    const [otp, setOtp] = useState("");

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);


  async function handleVerify() {

    try {

        setLoading(true);

        const res = await fetch(
            "http://localhost:4130/api/v1/users/verify",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    Email: email,

                    OTP: otp

                })
            }
        );

        const data = await res.json();

        if (!res.ok) {

            setMessage(data.message);
            return;

        }

        localStorage.setItem( "token", JSON.stringify(data));

        setMessage("OTP Verified Successfully");

        
        navigate("/");

        window.location.reload();

    }

    catch (err) {

        console.log(err);

        setMessage("Server Error");

    }

    finally {

        setLoading(false);

    }

}

    return (

        <>

            <div
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",

                    height: "250px",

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

                    <h1 style={{ color: "white", fontWeight: "bold", fonntSize: "50px" }}>
                        Email Verification
                    </h1>

                </div>

            </div>


            <Container className="my-5">

                <Row className="justify-content-center">

                    <Col lg={6} md={8}>

                        <div
                            className="shadow p-5 text-center"
                            style={{
                                borderRadius: "10px"
                            }}
                        >

                            <h3 className="mb-4">
                                Enter OTP
                            </h3>

                            <p className="text-muted mb-4">
                                OTP sent to your email
                            </p>


                            <Form.Control type="text" maxLength={6} value={otp} onChange={(e) =>  setOtp(e.target.value)  }
                                placeholder="Enter 6 digit OTP"
                                className="text-center"
                                style={{
                                    height: "60px",

                                    fontSize: "30px",

                                    letterSpacing: "15px",

                                    border: "2px solid #10b981"
                                }}
                            />


                            {
                                message && (

                                    <p
                                        className="mt-3"
                                        style={{
                                            color:
                                                message.includes("Successfully")
                                                    ? "green"
                                                    : "red"
                                        }}
                                    >
                                        {message}
                                    </p>

                                )
                            }


                            <Button
                                onClick={handleVerify}
                                className="mt-4"
                                style={{
                                    width: "100%",

                                    height: "50px",

                                    backgroundColor: "#10b981",

                                    border: "none",

                                    fontWeight: "bold"
                                }}
                            >

                                {
                                    loading
                                        ? "Verifying..."
                                        : "Verify OTP"
                                }

                            </Button>

                        </div>

                    </Col>

                </Row>

            </Container>

        </>

    );
}