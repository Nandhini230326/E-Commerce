import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Carousel from "react-bootstrap/Carousel";
import { fetchSlider } from "../features/slider/sliderSlice";

const Slider = () => {
    const dispatch = useDispatch();
    const { data: sliders, loading } = useSelector((state) => state.slider);

    useEffect(() => {
        dispatch(fetchSlider());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;

    if (!sliders || sliders.length === 0) return <p>No slider images</p>;

    return (
        <Carousel interval={2000} pause={false} indicators={false}>
            {sliders.map((item) => (
                <Carousel.Item key={item.id}>
                    <img
                        className="d-block w-100"
                        src={item.url}
                        alt={item.title || "slider image"}
                        referrerPolicy="no-referrer"
                        style={{ height: "400px", objectFit: "cover" }}
                        onError={(e) => {
                            e.target.src = "https://via.placeholder.com/1200x400?text=Image+Not+Available";
                        }}
                    />
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default Slider;
