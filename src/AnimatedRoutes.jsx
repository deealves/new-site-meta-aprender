// src/AnimatedRoutes.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
// eslint-disable-next-line
import { AnimatePresence, motion } from 'framer-motion';
import Hero from './components/Hero/Hero';

// 1. Crie o componente da nova página (faremos a seguir)
import Material from './components/Material/Material'; 

// 2. Defina as animações de página
const pageVariants = {
  // A página 'Hero' (quando sai)
  heroExit: {
    y: "-100%", // Sobe 100%
    transition: { duration: 0.8, ease: [0.6, 0.01, -0.05, 0.9] }
  },
  // A página 'Material' (quando entra)
  pageEnter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.5, ease: "easeOut" }
  },
  // A página 'Material' (quando sai, se você navegar para outro lugar)
  pageExit: {
    opacity: 0,
    y: "50px",
    transition: { duration: 0.3 }
  }
};

// 3. Este componente gerencia qual página mostrar e como animar
function AnimatedRoutes({ slides }) {
  const location = useLocation();

  return (
    // 'mode="wait"' espera a animação de saída (exit) terminar
    // antes de começar a animação de entrada (enter)
    <AnimatePresence mode="wait">
      
      {/* 'location.pathname' é a "chave" que o AnimatePresence usa 
          para saber que a página mudou. */}
      <Routes location={location} key={location.pathname}>
        
        {/* Rota 1: A Home (Hero) */}
        <Route 
          index 
          element={
            <motion.div
              exit="heroExit" // 1. Animação de SAÍDA do Hero
              variants={pageVariants}
            >
              <Hero slides={slides} />
            </motion.div>
          } 
        />
        
        {/* Rota 2: A Nova Página (Material) */}
        <Route 
          path="/material" 
          element={
            <motion.div
              initial={{ opacity: 0, y: "50px" }} // Começa invisível e abaixo
              animate="pageEnter" // 2. Animação de ENTRADA
              exit="pageExit"   // 3. Animação de SAÍDA (opcional)
              variants={pageVariants}
            >
              <Material />
            </motion.div>
          } 
        />

      </Routes>
    </AnimatePresence>
  );
}

export default AnimatedRoutes;