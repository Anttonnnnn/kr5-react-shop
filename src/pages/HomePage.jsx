
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="main home-page">
      <section className="home-hero">
        <span className="home-hero__label">SBD STORE</span>

        <h1 className="home-hero__title">
          Экипировка для силовых тренировок
        </h1>

        <p className="home-hero__description">
          Спортивная экипировка для пауэрлифтинга и силового спорта.
          Выбирайте товары для своих тренировок и соревнований.
        </p>

        <Link to="/catalog" className="home-hero__button">
          Перейти в каталог
        </Link>
      </section>

      <section className="home-info">
        <h2>Добро пожаловать в SBD STORE</h2>

        <p>
          В нашем каталоге представлена экипировка для силовых тренировок:
          трико, бинты, гетры, лямки и другие спортивные товары.
        </p>
      </section>
    </main>
  );
}

export default HomePage;
