import "./css/HomeBanner.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { motion } from "framer-motion";

import Banner from "../../assets/Banner.jpg";
import Banner2 from "../../assets/Banner2.jpg";
import Banner3 from "../../assets/Banner3.jpg";
import Banner4 from "../../assets/Banner4.jpg";

export default function HomeBanner() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: true,
        fade: true, // Smooth fade transition for cinematic feel
        cssEase: 'linear'
    };

    const slides = [
        {
            id: 1,
            image: Banner,
            title: "Redefine Your Style",
            subtitle: "Discover the latest trends in fashion with our exclusive collection.",
        },
        {
            id: 2,
            image: Banner2,
            title: "Elegant & Timeless",
            subtitle: "Crafted for those who appreciate the finer details in life.",
        },
        {
            id: 3,
            image: Banner3,
            title: "Casual Comfort",
            subtitle: "Look good, feel good. Everyday essentials for everyone.",
        },
        {
            id: 4,
            image: Banner4,
            title: "Season's Best Deals",
            subtitle: "Up to 50% off on selected items. Don't miss out!",
        },
    ];

    return (
        <div className="home-slider">
            <Slider {...settings}>
                {slides.map((slide) => (
                    <div key={slide.id} className="slide-wrapper">
                        <img src={slide.image} alt={slide.title} />

                        <div className="banner-overlay">
                            <div className="banner-content">
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                >
                                    {slide.title}
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                >
                                    {slide.subtitle}
                                </motion.p>

                                <motion.button
                                    className="banner-btn"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ duration: 0.5, delay: 0.6 }}
                                >
                                    Shop Now
                                </motion.button>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
}