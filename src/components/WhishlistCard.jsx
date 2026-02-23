import React from "react";
import { Card, Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../features/whishlist/whishlistSlice";

const WishlistItem = () => {
    const wishlist = useSelector((state) => state.wishlist.items);
    const dispatch = useDispatch();

    if (wishlist.length === 0)
        return <h5 className="text-center mt-4">Your Wishlist is Empty ❤️</h5>;

    return (
        <>
            {wishlist.map((item) => (
                <Card key={item.id} className="mb-3 shadow-sm">
                    <Card.Body className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-3">
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: "80px", height: "80px", objectFit: "cover" }}
                            />
                            <div>
                                <Card.Title>{item.name}</Card.Title>
                                <Card.Text>₹{item.price}</Card.Text>
                            </div>
                        </div>

                        <Button
                            variant="danger"
                            size="sm"
                            onClick={() => dispatch(removeFromWishlist(item.id))}
                        >
                            Remove
                        </Button>
                    </Card.Body>
                </Card>
            ))}
        </>
    );
};

export default WishlistItem;
