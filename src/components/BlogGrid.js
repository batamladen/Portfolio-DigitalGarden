import React from 'react';
import Link from '@docusaurus/Link';
import styles from './PostsGrid.module.css';

// ============================================================
// ADD YOUR BLOG POSTS HERE
// slug: the path to the post e.g. '/blog/my-first-post'
//       matches the file at docs/blog/my-first-post.md
// cover: URL or path like '/img/blog/post.jpg'
// tags: array of strings
// ============================================================
const posts = [

    {
        title: 'Dead Pirate Society',
        description: 'How I started a CTF team.',
        cover: '/img/blog/DPS.webp',
        tags: ['CTF', 'DPS'],
        slug: '/blog/dead-pirate-society',
        date: '20.11.2025',
    },
];

export default function BlogGrid() {
  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No posts yet — add some to the <code>posts</code> array in <code>src/components/BlogGrid.js</code>.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {posts.map((post, i) => (
        <Link key={i} to={post.slug} className={styles.card}>
          {post.cover && (
            <div className={styles.coverWrapper}>
              <img src={post.cover} alt={post.title} className={styles.cover} />
            </div>
          )}
          <div className={styles.cardBody}>
            <h3 className={styles.cardTitle}>{post.title}</h3>
            {post.description && (
              <p className={styles.cardDesc}>{post.description}</p>
            )}
            {post.date && (
              <p className={styles.cardDate}>{post.date}</p>
            )}
            {post.tags.length > 0 && (
              <div className={styles.tags}>
                {post.tags.map((tag) => (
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