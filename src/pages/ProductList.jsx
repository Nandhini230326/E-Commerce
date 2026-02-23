import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts, fetchProductsByCategory } from "../features/product/productSlice";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function ProductList() {
    const dispatch = useDispatch();
    const { category } = useParams();

    const { filtered: products, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        if (category) {
            dispatch(fetchProductsByCategory(category));
        } else {
            dispatch(fetchProducts());
        }
    }, [dispatch, category]);

    if (loading) return <h4 className="text-center mt-4">Loading...</h4>;
    if (error) return <h4 className="text-danger text-center mt-4">{error}</h4>;

    return (
        <div className="container mt-3">
            <h3 className="mb-3 text-capitalize">
                {category ? `${category} Products` : "All Products"}
            </h3>

            <div className="row">
                {products.length > 0 ? (
                    products.map((product) => (
                        <div className="col-md-3 mb-4" key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))
                ) : (
                    <h5 className="text-center mt-5">No products found!</h5>
                )}
            </div>
        </div>
    );
}
