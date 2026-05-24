import { createContext, useEffect, useState } from "react";

export const CategoryContext = createContext();

export default function CategoryProvider({ children }) {

    const [categories, setCategories] = useState([]);

    useEffect(() => {

        fetch("http://localhost:4130/api/v1/categories")

            .then(res => res.json())

            .then(data => {

                console.log("Categories", data);

                setCategories(data.data || data);

            })

            .catch(err => console.log(err));

    }, []);

    return (

        <CategoryContext.Provider
            value={{ categories }}
        >

            {children}

        </CategoryContext.Provider>

    );
}