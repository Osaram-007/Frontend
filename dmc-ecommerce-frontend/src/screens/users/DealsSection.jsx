import "./css/deals.css"
import DealsCard from "./DealsCard";
import tshirt from "../../assets/Tshirt.jpg";
import Shoes from "../../assets/Shoes.jpg";
import kidsWear from "../../assets/kidsWear.jpg";
import MensJeans from "../../assets/MensJeans.jpg";

export default function DealsSection(){
    const deals = [
        {
            id: 1,
            title: "T-Shirt",
            price: "999",
            image:tshirt,
        },
        {
            id: 2,
            title: "Shoes",
            price: "1999",
            image: Shoes,
        },
        {
            id: 3,
            title: "Kids wear",
            price:"1999",
            image: kidsWear,
        },
        {
            id: 4,
            title: "Mens Jeans",
            price: "1500",
            image: MensJeans,
        },
        

    ];
    return (
        <div className="deals-container">
            <h4>Best Deals for You</h4>

            <div className="deals-row">
                {deals.map((item)=>(
                <DealsCard
                    key={item.id}
                    image={item.image}
                    title={item.title}
                    price={item.price}
                />
                ))}

            </div>

        </div>
    );
}