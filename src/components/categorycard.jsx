import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

export default function CategoryCard({ item }) {

    const navigate = useNavigate();

    return (

        <Card className="shadow"
            style={{cursor: "pointer",borderRadius: "10px" }}  onClick={() => navigate(`/category/${item._id}`)} >

            <Card.Img variant="top"src={`http://localhost:4130/${item.CategoryImage}`}style={{    height: "180px",    objectFit: "cover"}}  />

            <Card.Body>

                <Card.Title>
                    {item.CategoryName}
                </Card.Title>

                <p style={{ color: "#10b981" }}>
                    {item.totalCars} Cars
                </p>

            </Card.Body>

        </Card>
    );
}