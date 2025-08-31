"use client";
import React from 'react';
import styles from './game-over-popup.module.css';

const GameOverPopup = ({ onRestart }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <h2>Game Over</h2>
        <p>The fox hit a stone!</p>
        <button onClick={onRestart} className={styles.button}>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default GameOverPopup;
