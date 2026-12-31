const OfflinePage = () => {
  return (
    <main className="offline-page">
      <section className="offline-card" aria-labelledby="offline-title">
        <div className="offline-illustration" aria-hidden="true">
          <span className="offline-spark offline-spark-one">✦</span>
          <span className="offline-spark offline-spark-two">✳</span>
          <div className="offline-bag">
            <span className="offline-bag-handle" />
            <svg viewBox="0 0 32 32" focusable="false">
              <path d="M5 11.5a17 17 0 0 1 21.1.1M9 16a10.8 10.8 0 0 1 6.9-2.5" />
              <path d="M17.8 14.1a10.8 10.8 0 0 1 5.2 2M13 20a4.5 4.5 0 0 1 2.5-.8" />
              <path d="m5 5 22 22" />
            </svg>
          </div>
          <span className="offline-status-dot" />
        </div>

        <p className="offline-eyebrow">Connection interrupted</p>
        <h1 id="offline-title">Your next bite is just a connection away.</h1>
        <p className="offline-description">
          It looks like you’ve lost your internet connection. Reconnect and
          we’ll get you back to the good stuff.
        </p>
        <div className="offline-status">
          <span />
          Waiting for your connection
        </div>
        <p className="offline-note">
          This page will be ready as soon as you’re back online.
        </p>
      </section>
    </main>
  );
};

export default OfflinePage;