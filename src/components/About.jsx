import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-copy">
          <p className="about-kicker">
            <span aria-hidden="true">✦</span> Made for your appetite
          </p>
          <h1 id="about-title">
            Good food.
            <br />
            <span>Good mood.</span>
          </h1>
          <p className="about-intro">
            We bring your neighborhood’s favorite flavors a little closer.
            Discover delicious meals, made with care and delivered with a smile.
          </p>
          <Link className="about-cta" to="/">
            Explore restaurants <span aria-hidden="true">→</span>
          </Link>
          <div className="about-signoff">
            <span className="about-signoff-dot" aria-hidden="true" />
            Fresh picks, happy plates
          </div>
        </div>

        <div className="about-visual">
          <img
            className="about-main-image"
            src="https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1000&q=85"
            alt="A colorful bowl of freshly prepared pasta"
          />
          <img
            className="about-accent-image"
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=85"
            alt="Freshly baked pizza topped with vegetables"
          />
          <div className="about-photo-note">
            <span className="about-note-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="m12 3 2.1 5.2L20 10l-5.9 1.8L12 17l-2.1-5.2L4 10l5.9-1.8L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" fill="currentColor" />
              </svg>
            </span>
            A little joy in every bite
          </div>
        </div>
      </section>

      <section className="about-values" aria-label="What makes us special">
        <article className="about-value">
          <span className="about-value-icon about-icon-orange" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3m-3 4v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <h2>Made with care</h2>
            <p>Thoughtful meals from kitchens around your neighborhood.</p>
          </div>
        </article>
        <article className="about-value">
          <span className="about-value-icon about-icon-green" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 21s7-4.4 7-11V5l-7-3-7 3v5c0 6.6 7 11 7 11Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <h2>Local favorites</h2>
            <p>Discover the small spots and big flavors worth finding.</p>
          </div>
        </article>
        <article className="about-value">
          <span className="about-value-icon about-icon-yellow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8m0-5v5h5m4-1v5l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <h2>Right on time</h2>
            <p>Easy ordering that gets the good stuff to your door.</p>
          </div>
        </article>
      </section>
    </main>
  );
};

export default About;
