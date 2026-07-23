import { useState } from "react";
import "../ProductCard.css";

function ProductCard({ title, emoji, price, description }) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="ProductCard">
      <h2 className="emoji">{emoji}</h2>
      <h1 className="title">{title}</h1>
      <h2 className="price">Rs. {price}</h2>
      <p className="description">{description}</p>

      <p className="quantity">🛒 Quantity: {quantity}</p>

      <p className="total">💰 Total: Rs. {price * quantity}</p>

      <button
        className="increase-button"
        onClick={() => setQuantity(prev => prev + 1)}
      >
        +
      </button>

      <button
        className="decrease-button"
        onClick={() =>
          setQuantity(prev => (prev === 0 ? 0 : prev - 1))
        }
      >
        -
      </button>

      <button
        className="reset"
        onClick={() => setQuantity(0)}
      >
        Reset
      </button>
    </div>
  );
}

export default ProductCard;