import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const sections = [
  {
    icon: '📝',
    title: 'Notes',
    to: '/notes',
    description:
      'Raw, unpolished notes from things I am learning — cybersecurity, programming, books, and everything in between.',
  },
  {
    icon: '🔐',
    title: 'Writeups',
    to: '/writeups',
    description:
      'CTF challenge writeups, vulnerability breakdowns, and solutions from Wargames BataMladen and other platforms.',
  },
  {
    icon: '📖',
    title: 'Articles',
    to: '/articles',
    description:
      'More polished, long-form pieces on cybersecurity topics, tools, techniques, and things worth writing about properly.',
  },
  {
    icon: '✍️',
    title: 'Blog',
    to: '/blog',
    description:
      'Personal thoughts, reflections, project updates, and anything else that does not fit neatly into a category.',
  },
];

export default function Home() {
  return (
    <Layout
      title="Welcome"
      description="Bata's Digital Garden — notes, writeups, articles, and thoughts"
    >
      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>🌱 digitalgarden.batamladen.com</p>
            <h1>
              Welcome to my <span className={styles.accent}>Digital Garden</span>
            </h1>
            <p className={styles.heroDesc}>
              A place where i put my learnings, write-up's, some articles, and a virtual bookshelf where i hold my drawings and books.
              Nothing here is final — a garden grows over time!
            </p>
            <p className={styles.heroSub}>
              Cybersecurity · CTFs · Programming · Books · Thoughts
            </p>
            <div className={styles.heroCta}>
              <Link className={styles.btnPrimary} to="/notes">
                Browse Notes
              </Link>
              <Link className={styles.btnSecondary} to="/writeups">
                Read Writeups
              </Link>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerIcon}>🌿</span>
          <div className={styles.dividerLine} />
        </div>

        {/* Section Cards */}
        <section className={styles.gridSection}>
          <h2 className={styles.gridTitle}>What's inside</h2>
          <div className={styles.grid}>
            {sections.map((s) => (
              <Link key={s.title} to={s.to} className={styles.card}>
                <span className={styles.cardIcon}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerIcon}>🌿</span>
          <div className={styles.dividerLine} />
        </div>

        {/* About blurb */}
        <section className={styles.about}>
          <p>
            “Be <span className={styles.accent}>yourself</span>; everyone else is already taken.”<br></br>
            ― Oscar Wilde
          </p>
          <Link to="https://batamladen.com" className={styles.mainSiteLink}>
            ← Visit main site
          </Link>
        </section>
      </main>
    </Layout>
  );
}