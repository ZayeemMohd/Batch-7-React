import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  const status = error?.status;
  const statusText = error?.statusText;
  const isNotFound = status === 404;

  return (
    <main className="error-page">
      <section className="error-card" aria-labelledby="error-title">
        <div className="error-illustration" aria-hidden="true">
          <span className="error-spark error-spark-one">✦</span>
          <span className="error-spark error-spark-two">✳</span>
          <div className="error-plate">
            <div className="error-bowl">
              <span className="error-food error-food-one" />
              <span className="error-food error-food-two" />
              <span className="error-food error-food-three" />
            </div>
          </div>
          <span className="error-utensil error-fork">〰</span>
          <span className="error-utensil error-spoon">◡</span>
        </div>

        <p className="error-eyebrow">
          {isNotFound ? "Wrong turn?" : "A little kitchen hiccup"}
        </p>
        <h1 id="error-title">
          {isNotFound
            ? "This page isn’t on the menu."
            : "Oops! Something went wrong."}
        </h1>
        <p className="error-description">
          {isNotFound
            ? "We couldn’t find the page you were looking for. Let’s get you back to something delicious."
            : "We’re having trouble serving this page right now. Please head home and try again."}
        </p>
        <p>{ status + ":" + statusText}</p>
        <Link className="error-home-link" to="/">
          Back to home <span aria-hidden="true">→</span>
        </Link>
        <p className="error-note">Good food is just around the corner.</p>
      </section>
    </main>
  );
};

export default Error;
