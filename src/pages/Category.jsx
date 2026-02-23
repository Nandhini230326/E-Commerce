import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductsByCategory } from "../features/product/productSlice";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
    const { category } = useParams();
    const dispatch = useDispatch();

    const { data, loading } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProductsByCategory(category));
    }, [category]);

    if (loading) return <h2 className="text-center mt-5">Loading...</h2>;

    return (
        <div className="container mt-4">
            <h3 className="mb-4 text-capitalize">{category} Products</h3>
            <div className="row">
                {data.length === 0 ? (
                    <h4>No products found</h4>
                ) : (
                    data.map((item) => (
                        <div className="col-md-3 mb-4" key={item.id}>
                            <ProductCard product={item} />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
