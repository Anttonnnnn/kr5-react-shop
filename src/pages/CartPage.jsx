
import { Link } from "react-router-dom";
import { products } from "../data/products";

function CartPage({ cartItems, onChangeQuantity, onRemove, onClear }) {
  const cartProducts = cartItems
    .map((item) => {
      const product = products.find(
        (product) => product.id === item.id
      );

      return product
        ? { ...product, quantity: item.quantity }
        : null;
    })
    .filter(Boolean);

  const totalCount = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="main cart-page" id="cart-top">
      <div className="cart-page__header">
        <span className="cart-page__label">SBD STORE</span>
        <h1>Корзина</h1>
        <p>Здесь собраны выбранные вами товары.</p>
      </div>

      {cartProducts.length === 0 ? (
        <section className="cart-empty">
          <div className="cart-empty__icon">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 20H52L56 55H8L12 20Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M23 24V16C23 11 27 7 32 7C37 7 41 11 41 16V24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h2>Ваша корзина пока пуста</h2>

          <p>
            Перейдите в каталог и выберите экипировку для своих
            тренировок.
          </p>

          <Link to="/catalog" className="cart-empty__button">
            Перейти в каталог
            <span>→</span>
          </Link>
        </section>
      ) : (
        <section className="cart-content">
          <div className="cart-items">
            {cartProducts.map((product) => (
              <article className="cart-item" key={product.id}>
                <img
                  className="cart-item__image"
                  src={product.image}
                  alt={product.alt}
                />

                <div className="cart-item__info">
                  <span className="cart-item__category">
                    {product.category}
                  </span>

                  <h2>{product.title}</h2>

                  <p className="cart-item__price">
                    {product.price.toLocaleString("ru-RU")} ₽
                  </p>
                </div>

                <div className="cart-item__quantity">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeQuantity(
                        product.id,
                        product.quantity - 1
                      )
                    }
                    disabled={product.quantity <= 1}
                    aria-label="Уменьшить количество"
                  >
                    −
                  </button>

                  <span>{product.quantity}</span>

                  <button
                    type="button"
                    onClick={() =>
                      onChangeQuantity(
                        product.id,
                        product.quantity + 1
                      )
                    }
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>
                </div>

                <div className="cart-item__subtotal">
                  {(product.price * product.quantity).toLocaleString(
                    "ru-RU"
                  )}{" "}
                  ₽
                </div>

                <button
                  className="cart-item__remove"
                  type="button"
                  onClick={() => onRemove(product.id)}
                >
                  Удалить
                </button>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Ваш заказ</h2>

            <div className="cart-summary__row">
              <span>Количество товаров</span>
              <strong>{totalCount}</strong>
            </div>

            <div className="cart-summary__row cart-summary__total">
              <span>Итого</span>
              <strong>
                {totalPrice.toLocaleString("ru-RU")} ₽
              </strong>
            </div>

            <button
              className="cart-summary__clear"
              type="button"
              onClick={onClear}
            >
              Очистить корзину
            </button>

            <Link to="/order" className="cart-summary__order">
              Перейти к оформлению
            </Link>
          </aside>
        </section>
      )}

      <section className="cart-steps">
        <h2>Как оформить покупку</h2>

        <div className="cart-steps__list">
          <Link to="/catalog" className="cart-step">
            <span className="cart-step__number">01</span>
            <h3>Выберите товары</h3>
            <p>Найдите подходящую экипировку в каталоге магазина.</p>
            <span className="cart-step__arrow">
              Перейти в каталог →
            </span>
          </Link>

          <a href="#cart-top" className="cart-step">
            <span className="cart-step__number">02</span>
            <h3>Проверьте корзину</h3>
            <p>Измените количество товаров и проверьте итоговую сумму.</p>
            <span className="cart-step__arrow">
              К началу корзины ↑
            </span>
          </a>

          <Link to="/order" className="cart-step">
            <span className="cart-step__number">03</span>
            <h3>Оформите заявку</h3>
            <p>Заполните форму, чтобы отправить заявку на покупку.</p>
            <span className="cart-step__arrow">
              К оформлению →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default CartPage;
