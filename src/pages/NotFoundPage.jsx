
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="main not-found-page">
      <section className="not-found">
        <h1 className="not-found__code">404</h1>

        <h2>Страница не найдена</h2>

        <p>
          Возможно, адрес указан неправильно или страница больше не существует.
        </p>

        <Link to="/" className="page-link">
          Вернуться на главную
        </Link>
      </section>
    </main>
  );
}

export default NotFoundPage;
