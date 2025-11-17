// src/components/Hero/Hero.jsx
import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './Hero.module.css';
import { useCursor } from '../../context/CursorContext';
import { Link } from 'react-router-dom';
import {
  // eslint-disable-next-line
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useVelocity,
  animate as motionAnimate
} from 'framer-motion';

const ArrowLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M15.75 19.5L8.25 12L15.75 4.5"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M8.25 4.5L15.75 12L8.25 19.5"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ShareIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"></circle>
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="19" r="3"></circle>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>
);

const staggerContainer = { animate: { transition: { staggerChildren: 0.02 } } };
const letterVariant = {
  initial: { opacity: 0, y: '100%' },
  animate: { opacity: 1, y: '0%', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 } },
  exit: { opacity: 0, y: '-100%', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};
const locationVariant = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.8, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3, ease: "easeIn" } }
};

const DRAG_BUFFER = 50;
const SPRING_OPTIONS = { type: 'spring', stiffness: 120, damping: 26, mass: 1.1 };

function Hero({ slides }) {
  const { setCursorVariant } = useCursor();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const scrollLocked = useRef(false);

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const x = useMotionValue(0);
  const velocity = useVelocity(x);

  const validWidth = width || 1;
  const skewX = useTransform(velocity, [-1000, -100, 0, 100, 1000], [-1.5, -0.6, 0, 0.6, 1.5]);
  const scale = useTransform(x, [-validWidth, 0, validWidth], [0.985, 1, 0.985]);
  const opacity = useTransform(x, [-validWidth, 0, validWidth], [0.92, 1, 0.92]);

  useEffect(() => {
    const updateWidth = () => {
      const container = containerRef.current;
      if (container) setWidth(Math.floor(container.clientWidth));
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const animateToIndex = useCallback((index) => {
    const target = -index * width;
    setIsAnimating(true);
    scrollLocked.current = true;
    motionAnimate(x, target, {
      ...SPRING_OPTIONS,
      duration: 0.9,
      ease: "easeOut",
      onComplete: () => {
        setIsAnimating(false);
        scrollLocked.current = false;
      }
    });
  }, [width, x]);

  useEffect(() => {
    if (width > 0) animateToIndex(currentIndex);
  }, [currentIndex, width, animateToIndex]);

  const onDragStart = () => setCursorVariant('dragging');
  const onDragEnd = (e, info) => {
    setCursorVariant('default');
    if (isAnimating || width === 0) return;
    const offset = info.offset.x;
    const vel = info.velocity.x;
    let newIndex = currentIndex;

    if (offset < -DRAG_BUFFER || vel < -500) {
      if (currentIndex < slides.length - 1) newIndex = currentIndex + 1;
    } else if (offset > DRAG_BUFFER || vel > 500) {
      if (currentIndex > 0) newIndex = currentIndex - 1;
    }

    if (newIndex !== currentIndex) setCurrentIndex(newIndex);
    else animateToIndex(currentIndex);
  };

  const handlePaginate = useCallback((dir) => {
    if (isAnimating || width === 0) return;
    if (dir > 0 && currentIndex < slides.length - 1) setCurrentIndex(p => p + 1);
    else if (dir < 0 && currentIndex > 0) setCurrentIndex(p => p - 1);
    else animateToIndex(currentIndex);
  }, [isAnimating, width, currentIndex, animateToIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e) => {
      e.preventDefault();
      if (scrollLocked.current || isAnimating) return;

      const delta = e.deltaY;
      if (Math.abs(delta) < 40) return;

      const direction = delta > 0 ? 1 : -1;
      scrollLocked.current = true;
      handlePaginate(direction);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [handlePaginate, isAnimating]);

  const handleMouseEnter = () => setCursorVariant('hover');
  const handleMouseLeave = () => setCursorVariant('default');

  const handle3DMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const xPos = e.clientX - bounds.left;
    const yPos = e.clientY - bounds.top;
    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;
    const relX = (xPos - centerX) / centerX;
    const relY = (yPos - centerY) / centerY;
    const maxRotation = 0.4;
    const rotateY = relX * maxRotation;
    const rotateX = -relY * maxRotation;
    rotX.set(rotateX);
    rotY.set(rotateY);
  };

  // --- Parallax do botão ---
  const buttonRotX = useMotionValue(0);
  const buttonRotY = useMotionValue(0);
  const handleButtonMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (e.clientY - bounds.top) / bounds.height - 0.5;
    buttonRotX.set(relY * -8); // inclinação leve
    buttonRotY.set(relX * 8);
  };
  const resetButtonTilt = () => {
    motionAnimate(buttonRotX, 0, { duration: 0.6, ease: "easeOut" });
    motionAnimate(buttonRotY, 0, { duration: 0.6, ease: "easeOut" });
  };

  return (
    <div className={styles.heroContainer} ref={containerRef}>
      <motion.div
        className={styles.filmStrip}
        style={{ x }}
        drag={!isAnimating ? "x" : false}
        dragConstraints={{ left: -width * (slides.length - 1), right: 0 }}
        dragElastic={0}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        {slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            className={styles.imageSlide}
            style={{
              backgroundImage: `url(${slide.image})`,
              scale: index === currentIndex ? 1 : scale,
              opacity: index === currentIndex ? 1 : opacity,
              skewX,
              rotateX: rotX,
              rotateY: rotY,
              transformPerspective: 1000,
              willChange: "transform"
            }}
            onMouseMove={handle3DMove}
            onMouseLeave={() => {
              rotX.set(0);
              rotY.set(0);
            }}
          >
            <div className={styles.imageOverlay}></div>
          </motion.div>
        ))}
      </motion.div>

      {/* UI Layer */}
      <div className={styles.uiLayer}>
        <div className={styles.centerWrapper}>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              className={styles.location}
              variants={locationVariant}
              initial="initial"
              animate="animate"
              exit="exit"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {slides[currentIndex].location}
            </motion.p>
          </AnimatePresence>

          <div className={styles.middleRow}>
            <div className={styles.horizontalLine}></div>
            <div className={styles.pagination}>
              0{currentIndex + 1} <span className={styles.divider}>|</span> 0{slides.length}
            </div>
            <div className={styles.horizontalLine}></div>

            <AnimatePresence mode="wait">
              <motion.h1
                key={currentIndex}
                className={styles.title}
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                exit="exit"
                aria-label={slides[currentIndex].title}
              >
                {slides[currentIndex].title.split("").map((char, i) => (
                  <motion.span key={i} variants={letterVariant} style={{ display: 'inline-block', overflow: 'hidden' }}>
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.h1>
            </AnimatePresence>

            <div className={styles.horizontalLine}></div>
            <div className={styles.navArrows}>
              <button className={styles.navArrow} onClick={() => handlePaginate(-1)} disabled={currentIndex === 0 || isAnimating}><ArrowLeft /></button>
              <button className={styles.navArrow} onClick={() => handlePaginate(1)} disabled={currentIndex === slides.length - 1 || isAnimating}><ArrowRight /></button>
            </div>
            <div className={styles.horizontalLine}></div>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.copyright}>© 2025 Copyright D.A</div>
          <Link 
            to="/material" // O destino da nova página
            className={styles.buttonWrapperLink} // Um novo estilo (opcional)
            onClick={() => setCursorVariant('loading')} // Ativa o cursor
          >
            <motion.div
              className={styles.buttonWrapper}
              style={{
                rotateX: buttonRotX,
                rotateY: buttonRotY,
                transformPerspective: 600
              }}
              onMouseMove={handleButtonMove}
              onMouseLeave={resetButtonTilt}
            >
              <button className={styles.viewProjectButton}>Ver Material</button>
            </motion.div>
          </Link>
          <button className={styles.followButton}>Siga-nos <ShareIcon /></button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
