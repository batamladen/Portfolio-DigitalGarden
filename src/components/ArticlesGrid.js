import React from 'react';
import Link from '@docusaurus/Link';
import styles from './PostsGrid.module.css';

// ============================================================
// ADD YOUR ARTICLES HERE
// slug: the path to the article e.g. '/articles/veracrypt'
//       matches the file at docs/articles/veracrypt.md
// cover: URL or path like '/img/articles/veracrypt.jpg'
// tags: array of strings
// ============================================================
const articles = [
  // Example — uncomment and edit:
  // {
  //   title: 'Protect Your Important Data (VeraCrypt)',
  //   description: 'A guide to encrypting your files and drives using VeraCrypt.',
  //   cover: '/img/articles/veracrypt.jpg',
  //   tags: ['Privacy', 'Encryption'],
  //   slug: '/articles/veracrypt',
  // },
  // {
  //   title: 'Tor & Dark Web in a Nutshell',
  //   description: 'How Tor works and what the dark web actually is.',
  //   cover: '/img/articles/tor.jpg',
  //   tags: ['Dark Web', 'Privacy'],
  //   slug: '/articles/tor-dark-web',
  // },
];

export default function ArticlesGrid() {
  if (articles.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No articles yet — add some to the <code>articles</code> array in <code>src/components/ArticlesGrid.js</code>.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {articles.map((article, i) => (
        <Link key={i} to={article.slug} className={styles.card}>
          {article.cover && (
            <div className={styles.coverWrapper}>
              <img src={article.cover} alt={article.title} className={styles.cover} />
            </div>
          )}
          <div className={styles.cardBody}>
            <h3 className={styles.cardTitle}>{article.title}</h3>
            {article.description && (
              <p className={styles.cardDesc}>{article.description}</p>
            )}
            {article.tags.length > 0 && (
              <div className={styles.tags}>
                {article.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>#{tag}</span>
                ))}
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}