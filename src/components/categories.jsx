import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../features/category/categorySlice";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";

const Categories = () => {
    const dispatch = useDispatch();
    const { data: categories, loading } = useSelector((state) => state.categories);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    if (loading) return <h4 className="text-center">Loading...</h4>;
    if (!categories) return <h4 className="text-center">No Categories Found</h4>;

    // ✅ Flatten your row1, row2, row3 arrays
    const allImages = [
        ...(categories.row1 || []),
        ...(categories.row2 || []),
        ...(categories.row3 || []),
    ];

    return (
        <div className="container mt-4 mb-5">
            <h2 className="mb-3">SHOP BY CATEGORY</h2>

            <Row>
                {allImages.map((img, index) => (
                    <Col key={index} xs={6} md={2} className="mb-3">
                        <Image src={img} fluid rounded />
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default Categories;
