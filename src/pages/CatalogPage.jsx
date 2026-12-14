
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CatalogControls from "../components/CatalogControls";
import ProductList from "../components/ProductList";
import { getProducts } from "../api/productsApi";
import { getPreparedProducts } from "../utils/productUtils";

function CatalogPage({ onAddToCart, cartCount }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortType, setSortType] = useState("default");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError("");

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }

        setError(err.message || "Не удалось загрузить товары.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setReloadKey((previousKey) => previousKey + 1);
  };

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  return (
    <main className="main catalog-page">
      <div className="catalog-page__header">
        <h1 className="main__title">Каталог товаров</h1>

        <div className="catalog-page__stats">
          <span>
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </span>

          <span>
            Добавлено в корзину: <strong>{cartCount}</strong>
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="status-message">
          Загрузка товаров...
        </div>
      ) : error ? (
        <div className="status-message status-message--error">
          <p>Не удалось загрузить каталог: {error}</p>

          <button
            type="button"
            className="button"
            onClick={handleRetry}
          >
            Попробовать снова
          </button>
        </div>
      ) : (
        <>
          <CatalogControls
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            sortType={sortType}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onSortChange={setSortType}
          />

          <ProductList
            products={visibleProducts}
            onAddToCart={onAddToCart}
          />
        </>
      )}

      {cartCount > 0 && (
        <Link to="/cart" className="floating-cart">
          <span className="floating-cart__icon">🛒</span>

          <span className="floating-cart__text">
            Перейти в корзину
          </span>

          <span className="floating-cart__count">
            {cartCount}
          </span>
        </Link>
      )}
    </main>
  );
}

export default CatalogPage;
