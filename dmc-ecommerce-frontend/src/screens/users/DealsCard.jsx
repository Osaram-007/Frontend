import { motion } from "framer-motion";

export default function DealsCard({ image, title, price }) {
    return (
        <motion.div
            className="deal-card"
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <div className="deal-badge">SALE</div>
            <img src={image} alt={title} />
            <h6>{title}</h6>
            <p>From ₹{price}</p>
        </motion.div>
    );
}