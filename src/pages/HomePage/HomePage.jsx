import css from "./HomePage.module.css";

export default function HomePage() {
  return (
    <section className={css.hero}>
      <div className={css.inner}>
        <h1 className={css.title}>Campers of your dreams</h1>
        <p className={css.text}>Find everything you want in our catalog</p>

        <a href="/catalog" className={css.hero_button}>
          View Now
        </a>
      </div>
    </section>
  );
}
