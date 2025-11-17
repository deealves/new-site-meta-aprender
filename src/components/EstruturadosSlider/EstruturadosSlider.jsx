// src/components/EstruturadosSlider/EstruturadosSlider.jsx
import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './EstruturadosSlider.module.css'; // Usará seu próprio CSS
import { useCursor } from '../../context/CursorContext';
import {
  motion,
  useMotionValue,
  useTransform,
  useVelocity,
  animate as motionAnimate
} from 'framer-motion';

// --- Ícones SVG (Setas) ---
const ArrowLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M15.75 19.5L8.25 12L15.75 4.5"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M8.25 4.5L15.75 12L8.25 19.5"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// --- Componente BookCard (agora dentro do Slider) ---
const BookCard = ({ img, title }) => {
  const { setCursorVariant } = useCursor();

  // O hover agora é controlado pelo CSS (sempre visível)
  return (
    <div 
      className={styles.bookCard}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      <img src={img} alt={title} className={styles.bookImage} />
      {/* Overlay e Botão (Sempre visíveis) */}
      <div className={styles.bookOverlay}></div>
      <div className={styles.bookButtonContainer}>
        <button 
          className={styles.bookAccessButton}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          Acessar
        </button>
      </div>
    </div>
  );
};

// --- Lógica Principal do Slider ---
const DRAG_BUFFER = 50;
// Use a mesma física do seu Hero
const SPRING_OPTIONS = { type: 'spring', stiffness: 140, damping: 28, mass: 1.2 };

function EstruturadosSlider({ slides }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);

  const x = useMotionValue(0);
  const velocity = useVelocity(x);
  
  // Define quantos slides mostrar por vez
  const slidesPerView = isMobile ? 1 : 2;
  // Calcula a largura de um único slide
  const slideWidth = width / slidesPerView;

  const validWidth = slideWidth || 1;
  const skewX = isMobile ? useTransform(velocity, v => 0) : useTransform(velocity, [-1000, -100, 0, 100, 1000], [-1.5, -0.6, 0, 0.6, 1.5]);

  const animateToIndex = useCallback((index) => {
    // Garante que o índice não vá além do limite
    const maxIndex = slides.length - slidesPerView;
    const newIndex = Math.max(0, Math.min(index, maxIndex));

    const target = -newIndex * slideWidth;
    setIsAnimating(true);
    motionAnimate(x, target, {
      ...SPRING_OPTIONS,
      duration: 0.9,
      ease: "easeOut",
      onComplete: () => setIsAnimating(false)
    });
  }, [slideWidth, x, slides.length, slidesPerView]);

  
  // --- CORREÇÃO: 'handlePaginate' MOVIDO PARA CIMA ---
  const handlePaginate = useCallback((dir) => {
    if (isAnimating || width === 0) return;

    // Quantos slides pular (1 no mobile, 2 no desktop)
    const step = isMobile ? 1 : 2;
    const maxIndex = slides.length - slidesPerView;
    let newIndex = currentIndex + (dir * step);

    // Lógica de Loop Infinito
    if (newIndex > maxIndex) {
      newIndex = 0; // Volta para o início
    } else if (newIndex < 0) {
      newIndex = maxIndex; // Vai para o fim
    }
    
    setCurrentIndex(newIndex);
    
  }, [isAnimating, width, currentIndex, slides.length, slidesPerView, isMobile]);
  // --- FIM DA CORREÇÃO ---


  // Medição de largura e mobile
  useEffect(() => {
    const updateWidth = () => {
      const container = containerRef.current;
      if (container) setWidth(Math.floor(container.clientWidth));
    };
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    
    updateWidth();
    checkMobile();
    
    window.addEventListener('resize', updateWidth);
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', updateWidth);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Auto-play (Desktop e Mobile)
  useEffect(() => {
    if (width === 0) return; // Só roda se a largura for medida

    const intervalTime = isMobile ? 4000 : 3000; // 4s no mobile, 3s no desktop

    const interval = setInterval(() => {
      if (!isHovering && !isAnimating) {
        handlePaginate(1); // Chama a função que já existe
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isHovering, isAnimating, isMobile, width, handlePaginate]); // Adiciona 'handlePaginate'

  // Animação inicial
  useEffect(() => {
    if (width > 0) animateToIndex(currentIndex);
  }, [currentIndex, width, animateToIndex]);

  
  const onDragStart = () => setIsHovering(true); // Pausa no drag
  const onDragEnd = (e, info) => {
    setIsHovering(false); // Libera o auto-play
    if (isAnimating || width === 0) return;
    
    const offset = info.offset.x;
    const vel = info.velocity.x;
    let newIndex = currentIndex;
    const maxIndex = slides.length - slidesPerView;

    if (offset < -DRAG_BUFFER || vel < -500) {
      if (currentIndex < maxIndex) newIndex = currentIndex + (isMobile ? 1 : 2); // Pula 1 ou 2
    } else if (offset > DRAG_BUFFER || vel > 500) {
      if (currentIndex > 0) newIndex = currentIndex - (isMobile ? 1 : 2); // Pula 1 ou 2
    }

    // Garante que o novo índice está dentro dos limites
    newIndex = Math.max(0, Math.min(newIndex, maxIndex));

    if (newIndex !== currentIndex) setCurrentIndex(newIndex);
    else animateToIndex(currentIndex);
  };

  return (
    <motion.div 
      className={styles.sliderContainer} 
      ref={containerRef}
      onHoverStart={() => !isMobile && setIsHovering(true)}
      onHoverEnd={() => !isMobile && setIsHovering(false)}
    >
      <motion.div
        className={styles.filmStrip}
        style={{ x }}
        drag={!isAnimating ? "x" : false}
        dragConstraints={{ 
          // O limite é a largura de 1 slide * (total - slides visíveis)
          left: -slideWidth * (slides.length - slidesPerView), 
          right: 0 
        }}
        dragElastic={0.05}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        {slides.map((slide) => (
          <motion.div
            key={slide.id}
            className={styles.imageSlide}
            style={{
              // minWidth é 50% ou 100% da LARGURA DO CONTAINER
              minWidth: `calc(100% / ${slidesPerView})`,
              skewX: skewX,
              willChange: "transform"
            }}
          >
            <BookCard img={slide.image} title={slide.title} />
          </motion.div>
        ))}
      </motion.div>

      {/* --- SETAS DE NAVEGAÇÃO (Só Desktop) --- */}
      {!isMobile && (
        <>
          <button 
            className={`${styles.sliderNavArrow} ${styles.left}`} 
            onClick={() => handlePaginate(-1)} 
            disabled={isAnimating}>
            <ArrowLeft />
          </button>
          <button 
            className={`${styles.sliderNavArrow} ${styles.right}`} 
            onClick={() => handlePaginate(1)} 
            disabled={isAnimating}>
            <ArrowRight />
          </button>
        </>
      )}
    </motion.div>
  );
}

export default EstruturadosSlider;