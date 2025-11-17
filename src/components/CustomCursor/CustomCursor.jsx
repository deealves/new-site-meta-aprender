// src/components/CustomCursor/CustomCursor.jsx

import { useState, useEffect } from 'react';
import styles from './CustomCursor.module.css';
// eslint-disable-next-line
import { motion } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

function CustomCursor() {
  // ... (useState e useEffect de mousePosition permanecem os mesmos) ...
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { cursorVariant } = useCursor();

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  const cursorVariants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      width: 32,
      height: 32,
      backgroundColor: 'transparent',
      borderColor: '#fff',
      borderWidth: '1px',
    },
    hover: {
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      width: 64,
      height: 64,
      backgroundColor: 'transparent',
      borderColor: '#fff',
      borderWidth: '1px',
    },
    dragging: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      width: 80,
      height: 80,
      backgroundColor: 'transparent',
      borderColor: '#fff',
      borderWidth: '2px',
    },
    // --- 1. ADICIONE A NOVA VARIANTE "LOADING" ---
    loading: {
      x: mousePosition.x - 24, // Tamanho de 48px
      y: mousePosition.y - 24,
      width: 48,
      height: 48,
      backgroundColor: 'transparent',
      borderColor: 'rgba(255, 255, 255, 0.2)', // Borda de fundo sutil
      borderWidth: '2px',
    }
  };

  // Variantes para as setas DENTRO do cursor (como antes)
  const arrowVariants = {
    default: { opacity: 0 },
    hover: { opacity: 0 },
    dragging: { opacity: 1, transition: { delay: 0.1 } },
    loading: { opacity: 0 } // Esconde as setas no loading
  };
  
  // --- 2. VARIANTES PARA O SPINNER (O CÍRCULO INCOMPLETO) ---
  const loaderVariants = {
    default: { opacity: 0 },
    hover: { opacity: 0 },
    dragging: { opacity: 0 },
    loading: { opacity: 1 } // Só aparece no loading
  }

  return (
    <motion.div
      className={styles.cursor}
      animate={cursorVariant}
      variants={cursorVariants}
      transition={{
        type: "spring", stiffness: 500, damping: 30, mass: 0.5
      }}
    >
      {/* Setas (como antes) */}
      <motion.span className={styles.cursorArrow} variants={arrowVariants}>&lt;</motion.span>
      <motion.span className={styles.cursorArrow} variants={arrowVariants}>&gt;</motion.span>
      
      {/* --- 3. ADICIONE O SPINNER (LOADER) --- */}
      <motion.div
        className={styles.loader}
        variants={loaderVariants}
        animate={cursorVariant} // Controla a visibilidade
        transition={{ duration: 0.2 }}
      >
        <motion.div 
          className={styles.loaderSpinner}
          animate={{ rotate: 360 }} // Gira
          transition={{
            repeat: Infinity, // Gira para sempre
            duration: 1,
            ease: "linear"
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default CustomCursor;