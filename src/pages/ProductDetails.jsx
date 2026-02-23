import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Spinner, Button } from "react-bootstrap";
import { fetchProductById } from "../features/product/productSlice";
import { addToCart } from "../features/cart/cartSlice";

const ProductDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { selectedProduct: product, loading } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProductById(id));
    }, [dispatch, id]);

    const handleAddToCart = () => {
        if (product) {
            dispatch(addToCart(product));
            alert(`${product.name} added to cart 🛒`);
        }
    };

    if (loading || !product)
        return (
            <div className="text-center mt-5">
                <Spinner animation="border" />
            </div>
        );

    return (
        <Container className="mt-4">
            <Row>
                <Col md={6}>
                    <img
                        src={product.image || product.images?.[0] || "https://via.placeholder.com/500"}
                        alt={product.name}
                        className="img-fluid rounded shadow-sm"
                    />
                </Col>
                <Col md={6}>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <h5>
                        ₹{product.price}{" "}
                        <span className="text-success">{product.discount}% off</span>
                    </h5>
                    <p>⭐ {product.rating} ({product.reviews} reviews)</p>
                    <Button variant="dark" onClick={handleAddToCart}>Add to Cart</Button>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductDetails;
