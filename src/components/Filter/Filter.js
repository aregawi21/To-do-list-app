import React from 'react';
import styles from './Filter.module.css';

/**
 * Filter component for filtering tasks by status
 */
const Filter = ({ filter, setFilter, activeCount, completedCount }) => {
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'active', label: `Active (${activeCount})` },
    { value: 'completed', label: `Completed (${completedCount})` }
  ];

  return (
    <div className={styles.filter}>
      {filters.map(({ value, label }) => (
        <button
          key={value}
          className={`${styles.filterButton} ${filter === value ? styles.active : ''}`}
          onClick={() => setFilter(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default Filter;
