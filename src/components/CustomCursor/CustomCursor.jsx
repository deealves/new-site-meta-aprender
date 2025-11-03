// src/components/CustomCursor/CustomCursor.jsx

import { useState, useEffect } from "react";
import styles from "./CustomCursor.module.css";
// eslint-disable-next-line
import { motion } from "framer-motion";

// 1. Importe o nosso hook customizado
import { useCursor } from "../../context/CursorContext";

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  // 2. Leia o estado global do cursor
  const { cursorVariant } = useCursor();

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  // 3. Defina as "variantes" de animação
  //    Isso define os estilos para cada estado (default vs. hover)
  const cursorVariants = {
    // Estado Padrão
    default: {
      x: mousePosition.x - 16, // -16 para centralizar (metade de 32px)
      y: mousePosition.y - 16, // -16 para centralizar
      scale: 1,
      backgroundColor: "transparent",
      borderColor: "#fff",
      borderWidth: "1px",
    },
    // Estado Hover (como você descreveu)
    hover: {
      x: mousePosition.x - 32, // -32 para centralizar (metade de 64px)
      y: mousePosition.y - 32, // -32 para centralizar
      scale: 1, // Não precisamos de 'scale', vamos mudar o tamanho
      width: "64px",
      height: "64px",
      backgroundColor: "rgba(255, 255, 255, 0.2)", // Fundo com opacidade
      borderColor: "transparent", // Borda some
      borderWidth: "0px",
    },
  };

  return (
    <motion.div
      className={styles.cursor}
      // 4. Use a variante do "cérebro" para definir a animação
      animate={cursorVariant}
      variants={cursorVariants}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 30,
        mass: 0.5,
        // Faz a transição de cor e borda ser mais rápida
        default: { duration: 0.1 },
      }}
    />
  );
}

export default CustomCursor;
