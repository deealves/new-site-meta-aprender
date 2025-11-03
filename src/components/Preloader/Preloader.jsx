// src/components/Preloader/Preloader.jsx

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";
// eslint-disable-next-line
import { motion } from "framer-motion";

// Animação de saída (fade-out da tela preta)
const preloaderVariants = {
  initial: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.8, ease: "easeInOut" },
  },
};

// Esta é a função que o App.jsx nos passou
function Preloader({ onLoadingComplete }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Carregamento mais rápido (15ms * 100 = 1.5 segundos)
    const interval = setInterval(() => {
      setCount((prevCount) => {
        if (prevCount < 100) {
          return prevCount + 1;
        } else {
          clearInterval(interval); // Para o contador

          // AQUI ESTÁ A CORREÇÃO:
          // Espera um pouquinho (400ms) no 100
          // e DEPOIS avisa ao App que terminamos.
          setTimeout(() => {
            onLoadingComplete();
          }, 400);

          return 100;
        }
      });
    }, 15); // Velocidade do contador (era 30)

    return () => clearInterval(interval);
  }, [onLoadingComplete]); // Adicionamos a prop às dependências do useEffect

  return (
    <motion.div
      className={styles.preloader}
      variants={preloaderVariants}
      initial="initial"
      exit="exit" // Isso será ativado pelo AnimatePresence no App.jsx
    >
      <div className={styles.counterWrapper}>
        <h1 className={styles.count}>{count}</h1>

        {/* A trilha da linha de progresso */}
        <div className={styles.lineWrapper}>
          {/* A linha branca que cresce */}
          <motion.div
            className={styles.lineProgress}
            initial={{ scaleX: 0 }} // Começa com largura 0
            animate={{ scaleX: count / 100 }} // Anima scaleX de 0 a 1 (100%)
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default Preloader;
