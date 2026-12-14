
import { useEffect, useRef, useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, []);

  function handleAdd() {
    onAddToCart(product);
    setIsAdded(true);

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setIsAdded(false);
    }, 1200);
  }

  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={product.image}
        alt={product.alt}
      />

      <div className="product-card__content">
        <span className="product-card__category">
          {product.category}
        </span>

        <h3 className="product-card__title">
          {product.title}
        </h3>

        <p className="product-card__description">
          {product.description}
        </p>

        <div className="product-card__price">
          {product.price.toLocaleString("ru-RU")} ₽
        </div>

        <button
          className={`product-card__button ${
            isAdded ? "product-card__button--added" : ""
          }`}
          type="button"
          disabled={!product.inStock}
          onClick={handleAdd}
        >
          {!product.inStock
            ? "Нет в наличии"
            : isAdded
              ? "Добавлено ✓"
              : "Добавить в корзину"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
