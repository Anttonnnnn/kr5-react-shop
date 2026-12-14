
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";

function ProductPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError("");
        setProduct(null);

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }

        setError(err.message || "Не удалось загрузить товар.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  const handleRetry = () => {
    setReloadKey((previousKey) => previousKey + 1);
  };

  if (isLoading) {
    return (
      <main className="main product-page">
        <div className="status-message">
          Загрузка товара...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="main product-page">
        <div className="status-message status-message--error">
          <h1>Не удалось загрузить товар</h1>
          <p>{error}</p>

          <button
            type="button"
            className="button"
            onClick={handleRetry}
          >
            Попробовать снова
          </button>

          <Link to="/catalog" className="page-link">
            Вернуться в каталог
          </Link>
        </div>
      </main>
    );
  }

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
