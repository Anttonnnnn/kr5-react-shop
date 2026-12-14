
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import OrderPage from "./pages/OrderPage";
import CartPage from "./pages/CartPage";
import NotFoundPage from "./pages/NotFoundPage";

const STORAGE_KEY = "kr5-react-shop-cart";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  function handleAddToCart(product) {
    if (!product.inStock) return;

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { id: product.id, quantity: 1 }];
    });
  }

  function handleChangeQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  function handleRemoveFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  }

  function handleClearCart() {
    setCartItems([]);
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">
      <Header cartCount={cartCount} />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/catalog"
          element={
            <CatalogPage
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
            />
          }
        />

        <Route path="/catalog/:productId" element={<ProductPage />} />

        <Route path="/order" element={<OrderPage />} />

        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              onChangeQuantity={handleChangeQuantity}
              onRemove={handleRemoveFromCart}
              onClear={handleClearCart}
            />
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
