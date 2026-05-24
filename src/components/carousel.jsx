import Carousel from "react-bootstrap/Carousel";
import Button from "react-bootstrap/Button";

export default function Carousel1() {
      function scrollToSearch() {
        const el = document.getElementById("search-section");

        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    }
    return (
        <>
            <Carousel fade interval={3000}>

                <Carousel.Item>

                    <img
                        className="d-block w-100"
                        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop"
                        alt="First slide"
                        style={{
                            height: "85vh",
                            objectFit: "cover"
                        }}
                    />

                    <Carousel.Caption className="d-flex flex-column align-items-start justify-content-center h-100 pb-0" style={{ left: "8%", right: "auto", textAlign: "left" }}
                    >

                        <div style={{ maxWidth: "500px" }}>

                            <h3 className="fw-bold" style={{ fontSize: "2rem", lineHeight: "1.2" }} >
                                Shift into Gear :
                            </h3>
                            <h3 className="fw-bold" style={{ fontSize: "2rem", lineHeight: "1.2" }}>
                                Your Destination
                            </h3>
                            <h3 className="fw-bold" style={{
                                fontSize: "2rem", lineHeight: "1.2"
                            }}
                            >
                                For Car Excellence
                            </h3>
                            <p
                                style={{
                                    fontSize: "1.1rem"
                                }}
                            >
                                Drive your dream, Find your perfect car with us.
                            </p>



                            <Button
                                style={{
                                    backgroundColor: "#07851f",
                                    border: "none",
                                    padding: "10px 22px",
                                    fontWeight: "600",
                                    borderRadius: "8px"
                                }}
                                   onClick={scrollToSearch}

                            >
                                Browse Cars
                            </Button>

                        </div>

                    </Carousel.Caption>

                </Carousel.Item>


                <Carousel.Item>

                    <img
                        className="d-block w-100"
                        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop"
                        alt="Second slide"
                        style={{
                            height: "85vh",
                            objectFit: "cover"
                        }}
                    />

                    <Carousel.Caption
                        className="d-flex flex-column align-items-start justify-content-center h-100 pb-0"
                        style={{
                            left: "8%",
                            right: "auto",
                            textAlign: "left"
                        }}
                    >

                        <div style={{ maxWidth: "500px" }}>
                            <h3
                                className="fw-bold"
                                style={{
                                    fontSize: "2rem",
                                    lineHeight: "1.2"
                                }}
                            >
                                Shift into Gear :
                            </h3>
                            <h3
                                className="fw-bold"
                                style={{
                                    fontSize: "2rem",
                                    lineHeight: "1.2"
                                }}
                            >
                                Your Destination
                            </h3>
                            <h3
                                className="fw-bold"
                                style={{
                                    fontSize: "2rem",
                                    lineHeight: "1.2"
                                }}
                            >
                                For Car Excellence
                            </h3>
                            <p
                                style={{
                                    fontSize: "1.1rem"
                                }}
                            >
                                Drive your dream, Find your perfect car with us.
                            </p>

                            <Button
                                style={{
                                    backgroundColor: "#07851f",
                                    border: "none",
                                    padding: "10px 22px",
                                    fontWeight: "600",
                                    borderRadius: "8px"
                                }}
                                    onClick={scrollToSearch}

                            >
                                Browse Cars
                            </Button>

                        </div>

                    </Carousel.Caption>

                </Carousel.Item>


                <Carousel.Item>

                    <img
                        className="d-block w-100"
                        src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1600&auto=format&fit=crop"
                        alt="Third slide"
                        style={{
                            height: "85vh",
                            objectFit: "cover"
                        }}
                    />

                    <Carousel.Caption
                        className="d-flex flex-column align-items-start justify-content-center h-100 pb-0"
                        style={{
                            left: "8%",
                            right: "auto",
                            textAlign: "left"
                        }}
                    >

                        <div style={{ maxWidth: "500px" }}>

                            <h3
                                className="fw-bold"
                                style={{
                                    fontSize: "2rem",
                                    lineHeight: "1.2"
                                }}
                            >
                                Shift into Gear :
                            </h3>
                            <h3
                                className="fw-bold"
                                style={{
                                    fontSize: "2rem",
                                    lineHeight: "1.2"
                                }}
                            >
                                Your Destination
                            </h3>
                            <h3
                                className="fw-bold"
                                style={{
                                    fontSize: "2rem",
                                    lineHeight: "1.2"
                                }}
                            >
                                For Car Excellence
                            </h3>
                            <p
                                style={{
                                    fontSize: "1.1rem"
                                }}
                            >
                                Drive your dream, Find your perfect car with us.
                            </p>

                            <Button
                                style={{
                                    backgroundColor: "#07851f",
                                    border: "none",
                                    padding: "10px 22px",
                                    fontWeight: "600",
                                    borderRadius: "8px"
                                }}
                                    onClick={scrollToSearch}

                            >
                                Browse Cars
                            </Button>

                        </div>

                    </Carousel.Caption>

                </Carousel.Item>

            </Carousel>
        </>
    );
}