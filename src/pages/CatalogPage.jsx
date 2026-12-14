
import { useState } from "react";
import { Link } from "react-router-dom";
import CatalogControls from "../components/CatalogControls";
import ProductList from "../components/ProductList";
import { products } from "../data/products";
import { getPreparedProducts } from "../utils/productUtils";

function CatalogPage({ onAddToCart, cartCount }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortType, setSortType] = useState("default");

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
