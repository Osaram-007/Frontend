
import "./css/HomeBanner.css"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import Banner from "../../assets/Banner.jpg";
import Banner2 from "../../assets/Banner2.jpg";
import Banner3 from "../../assets/Banner3.jpg";
import Banner4 from "../../assets/Banner4.jpg";


export default function HomeBanner(){

    const settings = {
        dots: true,
        infinite:true,
        speed:600,
        slidesToShow:1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
    }
    return (
    //     <div
    //         style={{
    //         width: "100%", overflow :"auto"
    //     }}
    //     >
    //     <img
    //     src={Banner}
    //     alt="Home Banner"
    //     style={{
    //         width:"100%",
    //         height:"380px",
    //         objectFit:"fill"
    //     }}
    //     />
    // </div> 
    <div className="home-slider">
        <Slider {...settings}>
            <div>
                <img src={Banner} alt="Banner"/>
            </div>
            <div>
                <img src={Banner2} alt="Banner2"/>
            </div>
            <div>
                <img src={Banner3} alt="Banner3"/>
            </div>
            <div>
                <img src={Banner4} alt="Banner4"/>
            </div>
        </Slider>

    </div>
    )

    
}