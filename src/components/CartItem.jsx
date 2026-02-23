import React from "react";
import { Card, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";

const CartItem = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
        return <h5 className="text-center mt-4">Your Cart is Empty 🛒</h5>;
    }

    return (
        <>
            {cartItems.map((item) => (
                <Card key={item.id} className="mb-3">
                    <Card.Body className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    objectFit: "cover",
                                    marginRight: "15px",
                                }}
                            />
                            <div>
                                <Card.Title>{item.name}</Card.Title>
                                <Card.Text>
                                    ₹{item.price} × {item.quantity} = ₹
                                    {item.price * item.quantity}
                                </Card.Text>
                            </div>
                        </div>

                        <Button
                            variant="danger"
                            size="sm"
                            onClick={() => dispatch(removeFromCart(item.id))}
                        >
                            Remove
                        </Button>
                    </Card.Body>
                </Card>
            ))}
        </>
    );
};

export default CartItem;
