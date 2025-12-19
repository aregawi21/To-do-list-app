import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import styles from './Header.module.css';

/**
 * Header component with title and theme toggle
 */
const Header = ({ theme, toggleTheme }) => {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>My Tasks</h1>
      <button 
        className={styles.themeToggle}
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
      </button>
    </div>
  );
};

export default Header;
