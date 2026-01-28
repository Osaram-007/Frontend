export default function DealsCard({image,title,price}){
    return (
        <div className="deal-card">
            <img src={image} alt={title}/>
            <h6>{title}</h6>
            <p>From ₹{price}</p>

        </div>
    );
}