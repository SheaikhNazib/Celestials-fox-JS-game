"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './celestials-fox.module.css';
import GameOverPopup from './GameOverPopup';

const CelestialsFoxPage = () => {
    const runCount = 12; 
    const runBase = '/celestials-fox/fox-animation/small-fox-animation/running animation/fox3-run_';
    const runFrames = Array.from({ length: runCount }, (_, i) => encodeURI(`${runBase}${String(i).padStart(2, '0')}.png`));

    const jumpCount = 31; 
    const jumpBase = '/celestials-fox/fox-animation/small-fox-animation/jump animation/fox3-jump_';
    const jumpFrames = Array.from({ length: jumpCount }, (_, i) => encodeURI(`${jumpBase}${String(i).padStart(2, '0')}.png`));

    const [frame, setFrame] = useState(0);
    const [isJumping, setIsJumping] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [debug, setDebug] = useState(false);
    const [started, setStarted] = useState(false);
    const [stonesVisible, setStonesVisible] = useState(false);

    const foxRef = useRef(null);
    const containerRef = useRef(null);
    const stonesRef = useRef([]);
    const stonesTimeoutRef = useRef(null);
    const gameOverTriggeredRef = useRef(false);
    const jumpIntervalRef = useRef(null);

    useEffect(() => {
        if (isJumping || gameOver) return;
        const fps = 12;
        const interval = setInterval(() => {
            setFrame((f) => (f + 1) % runFrames.length);
        }, 1000 / fps);
        return () => clearInterval(interval);
    }, [runFrames.length, isJumping, gameOver]);

    const startJump = () => {
        if (!started || gameOver || isJumping) return;
        setIsJumping(true);
        let idx = 0;

        const fps = 11;
        if (jumpIntervalRef.current) clearInterval(jumpIntervalRef.current);
        jumpIntervalRef.current = setInterval(() => {
            setFrame(() => {
                const next = idx;
                idx += 1;
                if (idx >= jumpFrames.length) {
                    clearInterval(jumpIntervalRef.current);
                    jumpIntervalRef.current = null;
                    setIsJumping(false);
                    return 0;
                }
                return next;
            });
        }, 1000 / fps);
    };

 
    useEffect(() => {
        const onKey = (e) => {
            if (e.code === 'KeyD') {
                setDebug(d => !d);
                return;
            }
            if (e.code === 'Space' || e.key === ' ') {
                e.preventDefault();
                startJump();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [started, gameOver, isJumping, jumpFrames.length]);

    useEffect(() => {
        return () => {
            if (jumpIntervalRef.current) {
                clearInterval(jumpIntervalRef.current);
                jumpIntervalRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (!started || !stonesVisible) return;
        if (!containerRef.current) return;
        stonesRef.current = Array.from(containerRef.current.querySelectorAll('[data-stone]'));
    }, [started, stonesVisible]);

    useEffect(() => {
        if (!started) return; 
        if (gameOver) return; 
        let rafId;
        const hitScan = () => {
            const foxEl = foxRef.current;
            if (!foxEl) return;
            if (!stonesRef.current.length && containerRef.current) {
                stonesRef.current = Array.from(containerRef.current.querySelectorAll('[data-stone]'));
            }
            const foxRect = foxEl.getBoundingClientRect();
            const foxFeetTop = foxRect.bottom - foxRect.height * 0.28;
            for (const stone of stonesRef.current) {
                const s = stone.getBoundingClientRect();
                const hOverlap = (foxRect.right - s.left) > s.width * 0.15 && (s.right - foxRect.left) > s.width * 0.15;
                if (!hOverlap) continue;
                const stoneTopEffective = s.top + s.height * 0.05;
                const stoneBottomEffective = s.bottom - s.height * 0.15;
                const vOverlap = foxFeetTop < stoneBottomEffective && foxRect.bottom > stoneTopEffective;
                if (!vOverlap) continue;
                const jumpClear = isJumping && foxRect.bottom < s.top + s.height * 0.35;
                if (jumpClear) continue;
                if (!gameOverTriggeredRef.current) {
                    gameOverTriggeredRef.current = true;
                    setGameOver(true);
                }
                break;
            }
            if (!gameOver) rafId = requestAnimationFrame(hitScan);
        };
        rafId = requestAnimationFrame(hitScan);
        return () => cancelAnimationFrame(rafId);
    }, [gameOver, isJumping]);

    const handleRestart = () => {
        setGameOver(false);
        setFrame(0);
        setIsJumping(false);
        gameOverTriggeredRef.current = false;
        if (stonesTimeoutRef.current) {
            clearTimeout(stonesTimeoutRef.current);
            stonesTimeoutRef.current = null;
        }
        stonesRef.current = [];
        setStarted(true);
        setStonesVisible(false);
        stonesTimeoutRef.current = setTimeout(() => setStonesVisible(true), 3000);
    };

    const handleStart = () => {
        setFrame(0);
        setIsJumping(false);
        setGameOver(false);
        gameOverTriggeredRef.current = false;
        if (stonesTimeoutRef.current) {
            clearTimeout(stonesTimeoutRef.current);
            stonesTimeoutRef.current = null;
        }
        stonesRef.current = [];
        setStarted(true);
        setStonesVisible(false);
        stonesTimeoutRef.current = setTimeout(() => setStonesVisible(true), 3000);
    };

    useEffect(() => {
        return () => {
            if (stonesTimeoutRef.current) {
                clearTimeout(stonesTimeoutRef.current);
                stonesTimeoutRef.current = null;
            }
        };
    }, []);

    return (
        <div ref={containerRef} onTouchStart={(e) => { e.preventDefault(); startJump(); }} className={`${styles.container} ${gameOver ? 'gameOver' : ''}`}>
            <div className={styles.backdrop} />

            <div className={`${styles.layer} ${styles.sky}`} aria-hidden="true" />
            <div className={`${styles.layer} ${styles.stars}`} aria-hidden="true" />
            <div className={`${styles.layer} ${styles.trees}`} aria-hidden="true" />
            <div className={`${styles.layer} ${styles.road}`} aria-hidden="true" />

            {started && stonesVisible && (
                <div className={styles.stones} aria-hidden="true">
                    <img data-stone src="/celestials-fox/assets/stone1.png" className={styles.stone} data-depth="near" style={{ left: '18%', width: '5rem', ...(debug ? { outline: '2px solid red' } : {}) }} alt="stone" />
                    <img data-stone src="/celestials-fox/assets/stone3.png" className={styles.stone} data-depth="mid" style={{ left: '36%', width: '4rem', ...(debug ? { outline: '2px solid red' } : {}) }} alt="stone" />
                    <img data-stone src="/celestials-fox/assets/stone5.png" className={styles.stone} data-depth="far" style={{ left: '58%', width: '6rem', ...(debug ? { outline: '2px solid red' } : {}) }} alt="stone" />
                    <img data-stone src="/celestials-fox/assets/stone2.png" className={styles.stone} data-depth="mid" style={{ left: '78%', width: '4.5rem', ...(debug ? { outline: '2px solid red' } : {}) }} alt="stone" />
                </div>
            )}

            <img
                ref={foxRef}
                onClick={() => startJump()}
                src={isJumping ? jumpFrames[frame % jumpFrames.length] : runFrames[frame % runFrames.length]}
                alt={isJumping ? 'fox jumping' : 'fox running'}
                className={`${styles.fox} ${isJumping ? styles.jump : ''}`}
                style={debug ? { outline: '2px solid lime' } : undefined}
            />

            {gameOver && <GameOverPopup onRestart={handleRestart} />}

            {!started && (
                <div className={styles.startOverlay}>
                    <div className={styles.startCard}>
                        <div className={styles.startTitle}>Celestial Fox</div>
                        <div className={styles.startSubtitle}>Jump over stones and survive as long as you can. Press Space to jump.</div>
                        <button onClick={handleStart} className={styles.playButton}>
                            Play Now
                        </button>
                    </div>
                </div>
            )}
            {debug && !gameOver && (
                <div style={{ position: 'absolute', top: 8, left: 8, color: '#0f0', font: '12px monospace', zIndex: 100 }}>
                    Debug ON (press D to toggle)
                </div>
            )}

        </div>
    );
};

export default CelestialsFoxPage;