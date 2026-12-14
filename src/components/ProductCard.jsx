function ProductCard({ product, onAddToCart }) {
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
          className="product-card__button"
          type="button"
          disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
        >
          {product.inStock ? "Добавить в корзину" : "Нет в наличии"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;