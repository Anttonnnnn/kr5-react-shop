function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <section className="catalog-controls">
      <div className="catalog-controls__group">
        <label htmlFor="product-search">Поиск товаров</label>
        <input
          id="product-search"
          className="catalog-controls__input"
          type="text"
          placeholder="Введите название товара..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="catalog-controls__group">
        <label htmlFor="product-category">Категория</label>
        <select
          id="product-category"
          className="catalog-controls__select"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Все категории</option>
          <option value="singlets">Трико</option>
          <option value="knee-wraps">Коленные бинты</option>
          <option value="socks">Гетры</option>
          <option value="straps">Лямки</option>
          <option value="clothing">Одежда</option>
          <option value="elbow-sleeves">Налокотники</option>
          <option value="belts">Пояса</option>
          <option value="wrist-wraps">Кистевые бинты</option>
          <option value="knees">Наколенники</option>
        </select>
      </div>

      <div className="catalog-controls__group">
        <label htmlFor="product-sort">Сортировка</label>
        <select
          id="product-sort"
          className="catalog-controls__select"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию А–Я</option>
        </select>
      </div>
    </section>
  );
}

export default CatalogControls;