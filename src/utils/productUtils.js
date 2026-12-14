export function searchProducts(products, searchQuery) {
  const query = searchQuery.trim().toLowerCase();

  if (!query) {
    return products;
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(query)
  );
}

export function filterProducts(products, selectedCategory) {
  if (selectedCategory === "all") {
    return products;
  }

  return products.filter(
    (product) => product.categoryId === selectedCategory
  );
}

export function sortProducts(products, sortType) {
  const sortedProducts = [...products];

  switch (sortType) {
    case "price-asc":
      return sortedProducts.sort((a, b) => a.price - b.price);

    case "price-desc":
      return sortedProducts.sort((a, b) => b.price - a.price);

    case "title-asc":
      return sortedProducts.sort((a, b) =>
        a.title.localeCompare(b.title, "ru")
      );

    default:
      return sortedProducts;
  }
}

export function getPreparedProducts(
  products,
  searchQuery,
  selectedCategory,
  sortType
) {
  const searchedProducts = searchProducts(products, searchQuery);
  const filteredProducts = filterProducts(
    searchedProducts,
    selectedCategory
  );

  return sortProducts(filteredProducts, sortType);
}