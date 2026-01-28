import "./css/HomeBrandStrip.css"
import banner5 from "../../assets/Banner5.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router";
import banner from "../../assets/Banner.jpg";




const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 600,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
};

const brands = [
  { id: 1, image: banner5, name: "Brand 1" },
  { id: 2, image: banner5, name: "Brand 2" },
  { id: 3, image: banner5, name: "Brand 3" },
  { id: 4, image: banner5, name: "Brand 4" },
  { id: 5, image: banner5, name: "Brand 5" },
];

export default function HomeBrandStrip(){
    const navigate = useNavigate();
    return (
    <div className="brand-strip-container" >   
     <div className="brand-carousel">
      <Slider {...settings}>
      {brands.map((brand) => (
        <div 
          key={brand.id} 
          className="brand-card"
          onClick={() => navigate(`/brand/${brand.id}`)}
        >
          <img src={brand.image} alt={brand.name} />
        </div>
      ))}
        </Slider>
        </div>

        <div className="brand-info">
            <h2>Just for You</h2>
            <p>Discover trending & premium brands curated for you</p>
            <button>Explore Collection</button>
        </div>

  </div>

  


  );
}