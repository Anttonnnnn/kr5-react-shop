
import Alert from "@mui/material/Alert";
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="products-empty">
        <Alert severity="info" variant="outlined">
          По выбранным условиям товары не найдены.
        </Alert>
      </div>
    );
  }

  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}

export default ProductList;
