
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

function CustomSelect({ id, label, value, options, onChange }) {
  return (
    <div className="catalog-controls__group">
      <FormControl fullWidth size="small">
        <InputLabel id={`${id}-label`}>{label}</InputLabel>

        <Select
          id={id}
          labelId={`${id}-label`}
          value={value}
          label={label}
          onChange={(event) => onChange(event.target.value)}
          sx={{
            color: "#f5f5f5",
            backgroundColor: "#1b1b1b",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#555555"
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#d4af37"
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#d4af37"
            },
            "& .MuiSvgIcon-root": {
              color: "#d4af37"
            }
          }}
        >
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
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
        <TextField
          id="product-search"
          label="Поиск товаров"
          placeholder="Введите название товара..."
          variant="outlined"
          size="small"
          fullWidth
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          sx={{
            "& .MuiInputBase-root": {
              color: "#f5f5f5",
              backgroundColor: "#1b1b1b"
            },
            "& .MuiInputLabel-root": {
              color: "#bdbdbd"
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "#d4af37"
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#555555"
            },
            "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#d4af37"
            },
            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#d4af37"
            }
          }}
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
