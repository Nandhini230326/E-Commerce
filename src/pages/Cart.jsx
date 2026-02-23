import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart, resetCartCounter } from "../features/cart/cartSlice";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const dispatch = useDispatch();
    const items = useSelector((state) => state.cart.items);
    const navigate = useNavigate();

    // Reset badge when page opens
    useEffect(() => {
        dispatch(resetCartCounter());
    }, [dispatch]);

    const totalPrice = items.reduce((sum, item) => sum + Number(item.price), 0);

    if (items.length === 0)
        return <h3 className="text-center mt-4">Your Cart is Empty 🛒</h3>;

    return (
        <div className="container mt-4">

            <h2 className="mb-4">🛒 Cart ({items.length})</h2>

            <div className="row">
                {/* LEFT SIDE – ITEMS */}
                <div className="col-md-8">
                    {items.map(item => (
                        <Card key={item.id} className="mb-3 shadow-sm p-3">
                            <div className="d-flex gap-3 align-items-center">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    width={120}
                                    height={120}
                                    style={{ objectFit: "cover", borderRadius: "8px" }}
                                />

                                <div className="flex-grow-1">
                                    <h5>{item.name}</h5>
                                    <p className="text-muted">₹{item.price}</p>
                                </div>

                                <Button
                                    variant="outline-danger"
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                >
                                    Remove
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* RIGHT SIDE – ORDER SUMMARY */}
                <div className="col-md-4">
                    <Card className="p-3 shadow-sm">
                        <h5 className="mb-3">Order Summary</h5>

                        <div className="d-flex justify-content-between mb-2">
                            <span>Total Items:</span>
                            <span>{items.length}</span>
                        </div>

                        <div className="d-flex justify-content-between mb-3">
                            <span>Total Price:</span>
                            <strong>₹{totalPrice}</strong>
                        </div>

                        <Button
                            variant="warning"
                            className="w-100 mb-2"
                            onClick={() => dispatch(clearCart())}
                        >
                            Clear Cart
                        </Button>

                       <Button 
                            variant="success" 
                            onClick={() => navigate("/checkout-details")}
                        >
                        Checkout
                    </Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Cart;
