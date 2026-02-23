import React from "react";
import Slider from "../components/Slider";
import Categories from "../components/categories";
import ProductList from "../pages/ProductList";

const Home = () => {
    return (
        <>
            <Slider />
            <Categories />
            <ProductList />
        </>
    );
};

export default Home;
