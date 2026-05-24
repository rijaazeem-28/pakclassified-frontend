import { useState } from "react";

import Carousel1 from "../components/carousel";

import Categories from "../components/categorylist";

import LatestAds from "../components/latest";

import SearchBar from "../components/searchbar";

import { Container, Row, Col } from "react-bootstrap";
import Searchcard from "../components/searchcard";

export default function Home() {

    const [searchAds, setSearchAds] = useState([]);




    return (

        <>

            <Carousel1 />



            <SearchBar setAds={setSearchAds} />


            {
                searchAds.length > 0 && (

                    <Container fluid className="my-5">

                        <h1 className="text-center mb-4" style={{ color: "#10b981", fontWeight: "bold" }}  >
                            Search Results
                        </h1>



                        <Searchcard ads={searchAds} />

                    </Container>

                )
            }




            <Categories />



            <LatestAds />

        </>

    );

}