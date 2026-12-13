
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import { products } from "./data/products";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <h1 className="main__title">Каталог товаров</h1>
        <ProductList products={products} />
      </main>
    </div>
  );
}

export default App;
