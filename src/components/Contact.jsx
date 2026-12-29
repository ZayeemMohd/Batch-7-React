import { useState } from "react";

const Contact = () => {
  const [messageSent, setMessageSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessageSent(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-copy">
          <p className="contact-kicker">
            <span aria-hidden="true">✦</span> Here for the hungry
          </p>
          <h1 id="contact-title">
            Let’s talk
            <br />
            <span>good food.</span>
          </h1>
          <p className="contact-intro">
            Got a question about an order, a restaurant, or what’s on the menu?
            We’d love to hear from you.
          </p>

          <div className="contact-details">
            <a className="contact-detail" href="mailto:hello@tastetable.example">
              <span className="contact-detail-icon" aria-hidden="true">
                @
              </span>
              <span>
                <span className="contact-detail-label">Email us</span>
                hello@tastetable.example
              </span>
            </a>
            <a className="contact-detail" href="tel:+15550142024">
              <span className="contact-detail-icon" aria-hidden="true">
                ↗
              </span>
              <span>
                <span className="contact-detail-label">Give us a call</span>
                +1 (555) 014-2024
              </span>
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon" aria-hidden="true">
                ◷
              </span>
              <span>
                <span className="contact-detail-label">We’re around</span>
                Mon–Sun, 9 am–9 pm
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <p className="contact-form-label">SEND US A NOTE</p>
            <h2>What’s on your mind?</h2>
            <p>Fill this in and our (pretend) team will be in touch.</p>
          </div>

          <div className="contact-form-fields">
            <label>
              Your name
              <input name="name" type="text" placeholder="Jamie Smith" required />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                placeholder="jamie@example.com"
                required
              />
            </label>
            <label>
              Your message
              <textarea
                name="message"
                placeholder="Tell us how we can help..."
                rows="4"
                required
              />
            </label>
          </div>

          <button className="contact-submit" type="submit">
            Send message <span aria-hidden="true">→</span>
          </button>
          {messageSent && (
            <p className="contact-confirmation" role="status">
              Thanks for reaching out! This demo form doesn’t send messages yet.
            </p>
          )}
          <p className="contact-form-note">A little note goes a long way.</p>
        </form>
      </section>
    </main>
  );
};

export default Contact;
