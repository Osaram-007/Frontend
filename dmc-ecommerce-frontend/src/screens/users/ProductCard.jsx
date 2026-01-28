export default function ProductCard({image,title,price}){
return (
    <div className="product-card">
        <img src={image} alt={title} />
        <p className="product-title">{title}</p>
        <p className="product-price">₹{price}</p>
    </div>
  );
}