import React from 'react';
import styles from './page.module.css';
import Link from 'next/link';

const page = () => {
  return (
    <div className={styles.landing}>
      <div className={styles.starsLayer} aria-hidden />
      <nav className={styles.nav}>
        <div className={styles.brand}>
          <span className={styles.logo} />
          <div>
            <div style={{ fontSize: '.95rem' }}>Celestials</div>
            <div style={{ fontSize: '.68rem', opacity: .8, marginTop: 2 }}>Mini Games</div>
          </div>
        </div>
        <div className={styles.links}>
          <a href="#features">Features</a>
          <a href="#play">Play</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <main className={styles.hero}>
        <section className={styles.copy}>
          <h1>Play as the curious fox and explore a dreamy world</h1>
          <p>Fast reflexes, charming pixel art, and short levels — perfect for quick fun. Jump, dodge, and collect orbs while the world scrolls by.</p>

          <div className={styles.ctaRow}>
            <Link href="/celestials-fox" aria-label="Play Celestials: Fox game">
              <button className={styles.playBtn} id="play">Play Now</button>
            </Link>
            <button className={styles.secondary}>Watch Trailer</button>
          </div>

          <div className={styles.featureRow} id="features">
            <div className={styles.feature}>
              <strong>Short Levels</strong>
              <div>Quick runs with escalating difficulty.</div>
            </div>
            <div className={styles.feature}>
              <strong>Beautiful Art</strong>
              <div>Hand-crafted parallax backgrounds.</div>
            </div>
            <div className={styles.feature}>
              <strong>Responsive</strong>
              <div>Plays great on desktop and mobile.</div>
            </div>
          </div>
        </section>

        <aside className={styles.illustration}>
          <div className={styles.card}>
            <div className={styles.foxWrap}>
              <img className={styles.foxImg} src="/celestials-fox/fox/large.png" alt="fox" />
            </div>
          </div>
        </aside>
      </main>

      <footer className={styles.siteFooter}>
        © {new Date().getFullYear()} Celestials — Built with care.
      </footer>
    </div>
  );
};

export default page;