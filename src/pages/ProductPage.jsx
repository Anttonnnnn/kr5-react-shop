
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";

function ProductPage() {
  const { productId } = useParams();
  const product = products.find(
    (item) => item.id === Number(productId)
  );

  if (!product) {
    return (
      <main className="main product-page">
        <h1>Товар не найден</h1>
        <p>К сожалению, такого товара нет в каталоге.</p>
        <Link to="/catalog" className="page-link">
          Вернуться в каталог
        </Link>
      </main>
    );
  }

  return (
    <main className="main product-page">
      <Link to="/catalog" className="page-link">
        ← Вернуться в каталог
      </Link>

      <section className="product-detail">
        <div className="product-detail__image-wrapper">
          <img
            className="product-detail__image"
            src={product.image}
            alt={product.alt}
          />
        </div>

        <div className="product-detail__content">
          <span className="product-card__category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <div className="product-detail__price">
            {product.price.toLocaleString("ru-RU")} ₽
          </div>

          <ul className="product-detail__specifications">
            <li>Материал: {product.material}</li>
            <li>Размер: {product.size}</li>
            <li>Гарантия: {product.warranty}</li>
            <li>
              Наличие: {product.inStock ? "В наличии" : "Нет в наличии"}
            </li>
          </ul>

          <Link to="/order" className="page-link">
            Оформить заявку
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProductPage;
