import { Row, Col, Form, Button } from "react-bootstrap";

import { Search } from "react-bootstrap-icons";

import { useEffect, useState } from "react";

export default function SearchBar({ setAds }) {

    const [keyword, setKeyword] = useState("");

    const [category, setCategory] = useState("");

    const [city, setCity] = useState("");

    const [categories, setCategories] = useState([]);

    const [cities, setCities] = useState([]);


    useEffect(() => {

        fetch("http://localhost:4130/api/v1/categories")

            .then(res => res.json())

            .then(data => {

                setCategories(data);

            });




        fetch("http://localhost:4130/api/v1/cities")

            .then(res => res.json())

            .then(data => {

                setCities(data);

            });

    }, []);






    async function handleSearch() {

        try {

            const res = await fetch(

                `http://localhost:4130/api/v1/ads/search?keyword=${keyword}&category=${category}&city=${city}`

            );

            const data = await res.json();

            console.log(data);

            setAds(data?.data || data || []);
        }

        catch (err) {

            console.log(err);

        }

    }




    return (

        <div id="search-section" style={{ backgroundColor: "#08b26b", padding: "18px", borderRadius: "2px", }} >

            <Row className="align-items-center g-3">



                <Col lg={3} md={6}>

                    <Form.Control type="text" placeholder="Keyword" value={keyword} onChange={(e) => setKeyword(e.target.value)} style={{ height: "50px", border: "none" }} />

                </Col>
                <Col lg={3} md={6}>

                    <Form.Select value={category} onChange={(e) => setCategory(e.target.value)} style={{ height: "50px", border: "none" }}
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


                <Col lg={3} md={6}>

                    <Form.Select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={{
                            height: "50px",
                            border: "none"
                        }}
                    >

                        <option value="">
                            Select City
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

                <Col lg={3} md={6}>

                    <Button
                        onClick={handleSearch}
                        style={{
                            width: "90%",
                            height: "50px",
                            backgroundColor: "#1f2430",
                            border: "none",
                            fontWeight: "bold",
                            fontSize: "20px"
                        }}
                    >

                        <Search className="me-2" />

                        Search

                    </Button>

                </Col>

            </Row>

        </div>

    );

}