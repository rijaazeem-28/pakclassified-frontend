import { Outlet } from "react-router-dom";
import Navbar2 from "../components/navbar2";
import Navbar1 from "../components/navbar";
import Footer from "../components/footer";



export default function Layout() {
    const token = localStorage.getItem("token");

    return (
        <>
            {token ? <Navbar2 /> : <Navbar1 />}
            <Outlet />
            <Footer/>
        </>
    );
}