import { useContext } from "react";
import { Row, Col, Container } from "react-bootstrap";
import CategoryCard from "../components/categorycard";
import { CategoryContext } from "../context/categorycontext";
export default function Categories() {

   const { categories } = useContext(CategoryContext);

    return (

        <Container fluid className="my-5">

            <h2
                className="text-center fw-bold mb-5"
                style={{ color: "#10b981" }}
            >
                Explore By Categories
            </h2>

            <Row>

                {
                    categories.map((item) => (

                        <Col lg={3} md={6} sm={12} className="mb-4">

                            <CategoryCard item={item} />

                        </Col>

                    ))
                }

            </Row>

        </Container>
    );
}