import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    removeFromWishlist,
    clearWishlist,
    resetWishlistCounter
} from "../features/wishlist/wishlistSlice";
import { Button, Card } from "react-bootstrap";

const Wishlist = () => {
    const dispatch = useDispatch();
    const items = useSelector((state) => state.wishlist.items);

    // Reset badge when wishlist page opens
    useEffect(() => {
        dispatch(resetWishlistCounter());
    }, [dispatch]);

    if (items.length === 0)
        return <h3 className="text-center mt-4">Your Wishlist is Empty ❤️</h3>;

    return (
        <div className="container mt-4">

            <h2 className="mb-4">❤️ Wishlist ({items.length})</h2>

            <div className="row">

                {/* LEFT SIDE — ITEMS */}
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
                                    onClick={() => dispatch(removeFromWishlist(item.id))}
                                >
                                    Remove
                                </Button>

                            </div>
                        </Card>
                    ))}
                </div>

                {/* RIGHT SIDE — SUMMARY */}
                <div className="col-md-4">
                    <Card className="p-3 shadow-sm">
                        <h5 className="mb-3">Wishlist Summary</h5>

                        <div className="d-flex justify-content-between mb-2">
                            <span>Total Items:</span>
                            <span>{items.length}</span>
                        </div>

                        <Button
                            variant="warning"
                            className="w-100 mt-2"
                            onClick={() => dispatch(clearWishlist())}
                        >
                            Clear Wishlist
                        </Button>
                    </Card>
                </div>
            </div>

        </div>
    );
};

export default Wishlist;
