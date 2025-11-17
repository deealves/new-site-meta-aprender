// src/components/Preloader/Preloader.jsx

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";
// eslint-disable-next-line
import { motion } from "framer-motion";
import { preloadImages } from '../../utils/imageLoader';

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

// 2. Aceite { slides, onLoadingComplete }
function Preloader({ slides, onLoadingComplete }) {
  const [count, setCount] = useState(0);
  // 3. Crie um estado para saber se as imagens carregaram
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Efeito 1: O contador
  useEffect(() => {
    // 40ms * 100 = 4 segundos de animação
    const interval = setInterval(() => {
      setCount((prevCount) => {
        if (prevCount < 100) {
          return prevCount + 4;
        } else {
          clearInterval(interval);
          return 100;
        }
      });
    }, 30); 

    return () => clearInterval(interval);
  }, []);

  // Efeito 2: Carregar as imagens
  useEffect(() => {
    const imageUrls = slides.map(s => s.image);
    preloadImages(imageUrls).then(() => {
      setImagesLoaded(true);
    });
  }, [slides]); // Depende dos slides

  // Efeito 3: Verificar se TUDO está pronto
  useEffect(() => {
    // 4. Só chame onLoadingComplete se AMBOS estiverem prontos
    if (count === 100 && imagesLoaded) {
      // Dê um pequeno respiro para o "100" ser visível
      setTimeout(() => {
        onLoadingComplete();
      }, 500); // 500ms de espera
    }
  }, [count, imagesLoaded, onLoadingComplete]);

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
