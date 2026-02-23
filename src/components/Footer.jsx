import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
    return (
        <footer className="bg-light pt-5 mt-5 border-top">
            <Container>

                {/* --- TOP SECTION: 4 COLUMNS --- */}
                <Row className="text-start">

                    {/* ---- ONLINE SHOPPING ---- */}
                    <Col md={3} sm={6} className="mb-4">
                        <h5 className="fw-bold mb-3">ONLINE SHOPPING</h5>
                        <p className="mb-1">Men</p>
                        <p className="mb-1">Women</p>
                        <p className="mb-1">Kids</p>
                        <p className="mb-1">Home & Living</p>
                        <p className="mb-1">Beauty</p>
                    </Col>

                    {/* ---- CUSTOMER POLICIES ---- */}
                    <Col md={3} sm={6} className="mb-4">
                        <h5 className="fw-bold mb-3">CUSTOMER POLICIES</h5>
                        <p className="mb-1">Contact Us</p>
                        <p className="mb-1">FAQ</p>
                        <p className="mb-1">Terms & Conditions</p>
                        <p className="mb-1">Privacy Policy</p>
                        <p className="mb-1">Return Policy</p>
                    </Col>

                    {/* ---- USEFUL LINKS ---- */}
                    <Col md={3} sm={6} className="mb-4">
                        <h5 className="fw-bold mb-3">USEFUL LINKS</h5>
                        <p className="mb-1">Blog</p>
                        <p className="mb-1">Careers</p>
                        <p className="mb-1">Site Map</p>
                        <p className="mb-1">Corporate Info</p>
                    </Col>

                    {/* ---- KEEP IN TOUCH ---- */}
                    <Col md={3} sm={6} className="mb-4">
                        <h5 className="fw-bold mb-3">KEEP IN TOUCH</h5>

                        <div className="d-flex gap-3 fs-4">
                            <a href="#" className="text-dark">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" className="text-dark">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="#" className="text-dark">
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="#" className="text-dark">
                                <i className="bi bi-youtube"></i>
                            </a>
                        </div>
                    </Col>

                </Row>

                {/* --- BOTTOM COPYRIGHT SECTION --- */}
                <Row className="text-center py-3 border-top mt-4">
                    <p className="mb-0">
                        © {new Date().getFullYear()} Myntra Clone — All Rights Reserved.
                    </p>
                </Row>

            </Container>
        </footer>
    );
}
