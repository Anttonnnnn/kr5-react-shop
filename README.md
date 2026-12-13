# Контрольная работа №5

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

## Практическая работа №19

Выполнено:

- Создан проект `kr5-react-shop` через Vite.
- Проект запущен локально.
- Подготовлена структура папки `src`.
- Создан файл `src/data/products.js` с 9 товарами.
- Создан функциональный компонент `Header`.
- Создан функциональный компонент `ProductCard`.
- Создан функциональный компонент `ProductList`.
- Реализован вывод товаров через React-компоненты.
- Данные передаются через `props`.
- Список товаров выводится через `map()`.
- Для элементов списка используется `key`.
- Добавлены базовые стили.
- Проверена адаптивность каталога.
- Проверена production-сборка проекта.

## Структура проекта

```text
kr5-react-shop/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md