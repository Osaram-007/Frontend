import "./css/HomeDeals.css"

export default function HomeDeals(){
    return (
        <div className="home-deals-section">
            <h3>Today's Deals</h3>
            
            <div className="home-deals-grid">
                <div className="deal-card">
                    <p className="deal-title">Starting Rs.490</p>
                    <p className="deal-sub">Daily Essentail</p>
            </div>

            <div className="deal-card">
                <p className="deal-title">Up to 50% off</p>
                <p className="deal-sub">Fashion & Accessories</p>
            </div>

            <div className="deal-card">
                <p className="deal-title">Buy 1 Get 1</p>
                <p className="deal-sub">Kids wear</p>
            </div>

            <div className="deal-card">
                <p className="deal-title">Under ₹999</p>
                <p className="deal-sub">Trending products</p>
            </div>
        </div>

        </div>
      
    )
}