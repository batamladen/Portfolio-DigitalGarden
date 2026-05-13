import React, { useState } from 'react';
import Layout from '@theme/Layout';
import styles from './bookshelf.module.css';

// ============================================================
// BOOKS — edit this array to add/remove books
// status: 'read' | 'reading' | 'want'
// rating: 1-5 (null if not read yet)
// ============================================================
const books = [
  {
    title: 'The Hacker and the State',
    author: 'Ben Buchanan',
    status: 'read',
    rating: 5,
    genre: 'Cybersecurity',
    yearRead: 2024,
    quotes: 'Excellent breakdown of how nation-states use cyber operations as geopolitical tools.',
  },
  {
    title: 'The Art of Invisibility',
    author: 'Kevin Mitnick',
    status: 'read',
    rating: 4,
    genre: 'Cybersecurity',
    yearRead: 2024,
    quotes: 'Practical privacy advice wrapped in engaging stories.',
  },
  {
    title: 'Ghost in the Wires',
    author: 'Kevin Mitnick',
    status: 'reading',
    rating: null,
    genre: 'Memoir',
    yearRead: null,
    quotes: '',
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    status: 'want',
    rating: null,
    genre: 'Programming',
    yearRead: null,
    quotes: '',
  },
];

// ============================================================
// DRAWINGS — just drop images into static/img/drawings/
// and add them to this array with a title and date
// ============================================================
const drawings = [
  // Example entries — replace with your own:
  // {
  //   file: 'drawing-001.jpg',   // filename in static/img/drawings/
  //   title: 'Portrait Study',
  //   date: '2024-03-15',
  // },
];

// ============================================================

const STATUS_CONFIG = {
  read:    { label: 'Read',         color: '#6a9367' },
  reading: { label: 'Reading',      color: '#9b7fd4' },
  want:    { label: 'Want to Read', color: '#5087d4' },
};

function Stars({ rating }) {
  if (!rating) return <span className={styles.noRating}>—</span>;
  return (
    <span className={styles.stars}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= rating ? styles.starFilled : styles.starEmpty}>★</span>
      ))}
    </span>
  );
}

// ── BOOKS TABLE ──────────────────────────────────────────────

function BooksTable() {
  const [sortCol, setSortCol] = useState('title');
  const [sortDir, setSortDir] = useState('asc');
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedRow, setExpandedRow] = useState(null);

  function handleSort(col) {
    if (sortCol === col) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortCol(col);
      setSortDir('asc');
    }
  }

  const filtered = books.filter(b => filterStatus === 'all' || b.status === filterStatus);

  const sorted = [...filtered].sort((a, b) => {
    let av = a[sortCol] ?? '';
    let bv = b[sortCol] ?? '';
    if (typeof av === 'string') av = av.toLowerCase();
    if (typeof bv === 'string') bv = bv.toLowerCase();
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  function SortIcon({ col }) {
    if (sortCol !== col) return <span className={styles.sortIcon}>↕</span>;
    return <span className={styles.sortIconActive}>{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  const counts = {
    all: books.length,
    read: books.filter(b => b.status === 'read').length,
    reading: books.filter(b => b.status === 'reading').length,
    want: books.filter(b => b.status === 'want').length,
  };

  return (
    <div className={styles.booksSection}>
      {/* Status filters */}
      <div className={styles.bookFilters}>
        {[
          { key: 'all',     label: 'All' },
          { key: 'read',    label: 'Read' },
          { key: 'reading', label: 'Reading' },
          { key: 'want',    label: 'Want to Read' },
        ].map(({ key, label }) => (
          <button
            key={key}
            className={`${styles.filterBtn} ${filterStatus === key ? styles.filterBtnActive : ''}`}
            onClick={() => setFilterStatus(key)}
          >
            {label}
            <span className={styles.filterCount}>{counts[key]}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {[
                { key: 'title',    label: 'Title' },
                { key: 'author',   label: 'Author' },
                { key: 'genre',    label: 'Genre' },
                { key: 'status',   label: 'Status' },
                { key: 'rating',   label: 'Rating' },
                { key: 'yearRead', label: 'Year Read' },
              ].map(({ key, label }) => (
                <th key={key} onClick={() => handleSort(key)} className={styles.th}>
                  {label} <SortIcon col={key} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((book, i) => (
              <React.Fragment key={i}>
                <tr
                  className={`${styles.tr} ${expandedRow === i ? styles.trExpanded : ''}`}
                  onClick={() => setExpandedRow(expandedRow === i ? null : i)}
                >
                  <td className={`${styles.td} ${styles.tdTitle}`}>{book.title}</td>
                  <td className={styles.td}>{book.author}</td>
                  <td className={styles.td}>{book.genre || '—'}</td>
                  <td className={styles.td}>
                    <span
                      className={styles.statusBadge}
                      style={{ backgroundColor: STATUS_CONFIG[book.status].color + '22', color: STATUS_CONFIG[book.status].color, border: `1px solid ${STATUS_CONFIG[book.status].color}55` }}
                    >
                      {STATUS_CONFIG[book.status].label}
                    </span>
                  </td>
                  <td className={styles.td}><Stars rating={book.rating} /></td>
                  <td className={styles.td}>{book.yearRead || '—'}</td>
                </tr>
                {expandedRow === i && book.quotes && (
                  <tr className={styles.notesRow}>
                    <td colSpan={6} className={styles.notesTd}>
                      <span className={styles.notesLabel}>❝ </span>{book.quotes}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <p className={styles.tableHint}>Click a row to see quotes · Click a column header to sort</p>
    </div>
  );
}

// ── DRAWINGS GRID ────────────────────────────────────────────

function DrawingsGrid() {
  const [lightbox, setLightbox] = useState(null); // { src, title, date }

  if (drawings.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span className={styles.emptyIcon}>🎨</span>
        <p>No drawings yet.</p>
        <p className={styles.emptyHint}>
          Drop images into <code>static/img/drawings/</code> and add them to the <code>drawings</code> array in <code>bookshelf.js</code>.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.drawingsGrid}>
        {drawings.map((d, i) => {
          const src = `/img/drawings/${d.file}`;
          return (
            <div key={i} className={styles.drawingCard} onClick={() => setLightbox({ src, title: d.title, date: d.date })}>
              <div className={styles.drawingImgWrapper}>
                <img src={src} alt={d.title} className={styles.drawingImg} />
                <div className={styles.drawingOverlay}>
                  <span className={styles.drawingOverlayIcon}>🔍</span>
                </div>
              </div>
              <div className={styles.drawingInfo}>
                <p className={styles.drawingTitle}>{d.title}</p>
                <p className={styles.drawingDate}>{d.date}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <div className={styles.lightboxContent} onClick={e => e.stopPropagation()}>
            <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox.src} alt={lightbox.title} className={styles.lightboxImg} />
            <div className={styles.lightboxMeta}>
              <p className={styles.lightboxTitle}>{lightbox.title}</p>
              <p className={styles.lightboxDate}>{lightbox.date}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── MAIN PAGE ────────────────────────────────────────────────

export default function Bookshelf() {
  const [tab, setTab] = useState('books');

  return (
    <Layout title="Bookshelf" description="Books and drawings">
      <main className={styles.main}>
        <div className={styles.header}>
          <h1>Bookshelf</h1>
          <p className={styles.subtitle}>A collection of books I've read and things I've drawn.</p>

          {/* Tabs */}
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${tab === 'books' ? styles.tabActive : ''}`}
              onClick={() => setTab('books')}
            >
              Books
            </button>
            <button
              className={`${styles.tab} ${tab === 'drawings' ? styles.tabActive : ''}`}
              onClick={() => setTab('drawings')}
            >
              Drawings
            </button>
          </div>
        </div>

        <div className={styles.tabContent}>
          {tab === 'books' ? <BooksTable /> : <DrawingsGrid />}
        </div>
      </main>
    </Layout>
  );
}