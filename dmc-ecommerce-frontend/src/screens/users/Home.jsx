
import MyNavbar from "./Navbar";
import HomeBanner from "./Homebanner";
import HomeCategoryCard from "./HomeCategoryCard";
import HomeDeals from "./HomeDeals";
import DealsSection from "./DealsSection";
import CategorySection from "./CategorySection";
import Tshirt from "../../assets/Tshirt.jpg";
import Shoes from "../../assets/Shoes.jpg";
import MensJeans from "../../assets/MensJeans.jpg";
import ShirtMen from "../../assets/ShirtMen.jpg";
import goggles from "../../assets/goggles.jpg";
import TraditionalMens from "../../assets/TraditionalMens.jpg";
import Accessories from "../../assets/AccessoriesWomen.jpg";
import HomeBrandStrip from "./HomeBrandStrip";


const mensProducts = [
  { id: 1, title: "Men T-Shirt", price: "₹499", image: Tshirt },
  { id: 2, title: "Men Jeans", price: "₹1299", image: MensJeans},
  { id: 3, title: "Shoes", price: "₹1999", image:Shoes  },
  {id: 4, title:"shirts", price:"999",image:ShirtMen },
  {id: 5, title:"Trendy goggles",price:"3999",image:goggles},
  {id: 6, title:"Traditional outfit",price:"3999",image:TraditionalMens},
];

const womensProducts = [
  { id: 1, title: "Women Dress", price: "₹899", image: "https://via.placeholder.com/150" },
  { id: 2, title: "Top", price: "₹599", image: "https://via.placeholder.com/150" },
  { id: 3, title: "Gold Accessories", price: "₹1499", image: Accessories},
];



export default function Home() {


return ( 
      <>
        <MyNavbar />
        <HomeBanner />
        <HomeCategoryCard />
        <HomeDeals />
        <HomeBrandStrip/>
        {/* <DealsSection/> */}
        <CategorySection title="Men's Fashion" products={mensProducts} gender="Mens" />
        <CategorySection title="Women's Fashion" products={womensProducts} gender="Womens" />
      </>
      
)
}
