
import { useNavigate } from "react-router";
import ProductCard from "./ProductCard";
import "./css/Category.css"

export default function CategorySection({title,products,gender}){
    const navigate = useNavigate();
    return (
        <div className="category-section">
            <h2 className="section-title">{title}</h2>

            <div className="product-row">
                {products.map((product)=>(
                    <div key={product.id} 
                    className="product-card"
                    onClick={()=> navigate(`/${gender}/${product.subcategory}`)
                }
                    style = {{cursor:"pointer"}}
                    >
                        <img src={product.image} alt={product.title}/>
                        <h4>{product.title}</h4>
                        <p>{product.price}</p>

                    </div>
                ))}

            </div>

        </div>
    )
}