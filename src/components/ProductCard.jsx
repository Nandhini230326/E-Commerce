// src/components/ProductCard.jsx
import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";
import { FaHeart } from "react-icons/fa";

export default function ProductCard({ product }) {
    const dispatch = useDispatch();

    // Debug check
    console.log("PRODUCT RECEIVED IN CARD:", product);

    if (!product) {
        console.warn("❌ product is undefined in ProductCard");
        return null;
    }

    const handleAddToCart = () => {
        console.log("ADDING TO CART:", product);
        dispatch(addToCart(product));
        alert(`${product.name} added to cart 🛒`);
    };

    const handleAddToWishlist = () => {
        dispatch(addToWishlist(product));
        alert(`${product.name} added to wishlist ❤️`);
    };

    return (
        <Card className="shadow-sm mb-4">

            <Link to={`/product/${product.id}`}>
                <Card.Img
                    src={
                        product.image ||
                        product.images?.[0] ||
                        "https://via.placeholder.com/300"
                    }
                    style={{ height: "250px", objectFit: "cover" }}
                />
            </Link>

            <Card.Body>
                <Card.Title className="fs-6">{product.name}</Card.Title>

                <Card.Text>
                    <strong>₹{product.price}</strong>{" "}
                    <span className="text-success">{product.discount}% Off</span>
                </Card.Text>

                <Card.Text className="text-muted">
                    ⭐ {product.rating}
                </Card.Text>

                <div className="d-flex justify-content-between">

                    <Link to={`/product/${product.id}`}>
                        <Button variant="outline-dark" size="sm">
                            View Details
                        </Button>
                    </Link>

                    <Button
                        variant="dark"
                        size="sm"
                        onClick={handleAddToCart}
                    >
                        Add to Cart
                    </Button>

                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={handleAddToWishlist}
                    >
                        <FaHeart />
                    </Button>

                </div>
            </Card.Body>
        </Card>
    );
}
