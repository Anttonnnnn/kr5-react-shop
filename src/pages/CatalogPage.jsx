
import { useEffect, useState } from "react";
import CatalogControls from "../components/CatalogControls";
import ProductList from "../components/ProductList";
import { products } from "../data/products";
import { getPreparedProducts } from "../utils/productUtils";

const STORAGE_KEY = "kr5-react-shop-added-count";

function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortType, setSortType] = useState("default");

  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = localStorage.getItem(STORAGE_KEY);
    return Number(savedCount) || 0;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(addedCount));
  }, [addedCount]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddToCart(product) {
    console.log("Товар добавлен:", product.title);
    setAddedCount((prevCount) => prevCount + 1);
  }

  return (
    <main className="main catalog-page">
      <div className="catalog-page__header">
        <h1 className="main__title">Каталог товаров</h1>

        <div className="catalog-page__stats">
          <span>
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </span>

          <span>
            Добавлено в корзину: <strong>{addedCount}</strong>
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
        onAddToCart={handleAddToCart}
      />
    </main>
  );
}

export default CatalogPage;
