
import { useEffect, useRef, useState } from "react";

function CustomSelect({ id, label, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleSelect(optionValue) {
    onChange(optionValue);
    setIsOpen(false);
  }

  return (
    <div className="catalog-controls__group">
      <label id={`${id}-label`}>{label}</label>

      <div className="custom-select" ref={selectRef}>
        <button
          id={id}
          className={`custom-select__trigger ${
            isOpen ? "custom-select__trigger--open" : ""
          }`}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={`${id}-label ${id}`}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span>{selectedOption?.label}</span>

          <span
            className={`custom-select__arrow ${
              isOpen ? "custom-select__arrow--open" : ""
            }`}
          >
            ▼
          </span>
        </button>

        {isOpen && (
          <div className="custom-select__menu" role="listbox">
            {options.map((option) => (
              <button
                key={option.value}
                className={`custom-select__option ${
                  value === option.value
                    ? "custom-select__option--selected"
                    : ""
                }`}
                type="button"
                role="option"
                aria-selected={value === option.value}
                onClick={() => handleSelect(option.value)}
              >
                <span>{option.label}</span>

                {value === option.value && (
                  <span className="custom-select__check">✓</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  const categoryOptions = [
    { value: "all", label: "Все категории" },
    { value: "singlets", label: "Трико" },
    { value: "knee-wraps", label: "Коленные бинты" },
    { value: "socks", label: "Гетры" },
    { value: "straps", label: "Лямки" },
    { value: "clothing", label: "Одежда" },
    { value: "elbow-sleeves", label: "Налокотники" },
    { value: "belts", label: "Пояса" },
    { value: "wrist-wraps", label: "Кистевые бинты" },
    { value: "knees", label: "Наколенники" }
  ];

  const sortOptions = [
    { value: "default", label: "По умолчанию" },
    { value: "price-asc", label: "Сначала дешевле" },
    { value: "price-desc", label: "Сначала дороже" },
    { value: "title-asc", label: "По названию А–Я" }
  ];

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

      <CustomSelect
        id="product-category"
        label="Категория"
        value={selectedCategory}
        options={categoryOptions}
        onChange={onCategoryChange}
      />

      <CustomSelect
        id="product-sort"
        label="Сортировка"
        value={sortType}
        options={sortOptions}
        onChange={onSortChange}
      />
    </section>
  );
}

export default CatalogControls;
