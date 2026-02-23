import { Navbar, Nav, Container, Form, FormControl, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../features/product/productSlice";

export default function NavComp() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const wishlistCount = useSelector((state) => state.wishlist.counter);
    const cartCount = useSelector((state) => state.cart.counter);

    const { isLoggedIn } = useSelector((state) => state.profile);

    const handleSearch = (e) => {
        dispatch(setSearchQuery(e.target.value));
        navigate("/products");
    };

    return (
        <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm py-2">
            <Container>

                <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-danger">
                    Myntra
                </Navbar.Brand>

                <Navbar.Toggle />

                <Navbar.Collapse>
                    <Nav className="me-auto ms-4 fw-semibold">
                        <Nav.Link as={Link} to="/category/men">Men</Nav.Link>
                        <Nav.Link as={Link} to="/category/women">Women</Nav.Link>
                        <Nav.Link as={Link} to="/category/kids">Kids</Nav.Link>
                    </Nav>

                    <Form className="d-flex me-4" style={{ width: "300px" }}>
                        <InputGroup>
                            <FormControl
                                type="search"
                                placeholder="Search for products"
                                onChange={handleSearch}
                            />
                        </InputGroup>
                    </Form>

                    <Nav className="fw-semibold align-items-center">

                        {/* Wishlist */}
                        <Nav.Link as={Link} to="/wishlist" className="position-relative me-3">
                            <FaHeart size={22} />
                            {wishlistCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {wishlistCount}
                                </span>
                            )}
                        </Nav.Link>

                        {/* Cart */}
                        <Nav.Link as={Link} to="/cart" className="position-relative me-3">
                            <FaShoppingCart size={22} />
                            {cartCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
                                    {cartCount}
                                </span>
                            )}
                        </Nav.Link>

                        {isLoggedIn ? (
                            <Nav.Link as={Link} to="/profile">
                                <FaUser size={22} />
                            </Nav.Link>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
