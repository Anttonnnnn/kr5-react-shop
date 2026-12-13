
function ProductCard({ product }) {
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
      </div>
    </article>
  );
}

export default ProductCard;
