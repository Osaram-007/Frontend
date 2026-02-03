import { useNavigate } from "react-router";
import "./css/HomeCategory.css";
import { motion } from "framer-motion";
import kidsWear from "../../assets/kidsWear.jpg";
import Tshirt from "../../assets/Tshirt.jpg";
import MensJeans from "../../assets/MensJeans.jpg";
import ShirtMen from "../../assets/ShirtMen.jpg";
import girls from "../../assets/girls.jpg";

export default function HomeCategoryCard() {
  const navigate = useNavigate();

  const categories = [
    { id: 1, title: "Men's Fashion", image: MensJeans, path: "/category/1/mens" },
    { id: 2, title: "Women's Fashion", image: Tshirt, path: "/category/2/women" },
    { id: 3, title: "Boys Fashion", image: ShirtMen, path: "/category/3/boys" },
    { id: 4, title: "Girls Fashion", image: girls, path: "/category/4/girls" },
    { id: 5, title: "Kids Wear", image: kidsWear, path: "/category/5/kids" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="category-wrapper"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {categories.map((cat) => (
        <motion.div
          key={cat.id}
          className="category-card"
          variants={item}
          onClick={() => navigate(cat.path)}
        >
          <div className="category-image">
            <img src={cat.image} alt={cat.title} />
          </div>

          <div className="category-info">
            <h3>{cat.title}</h3>
            <span>Explore →</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
