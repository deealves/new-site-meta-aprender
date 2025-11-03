// src/App.jsx
import { useState } from "react";
import "./index.css";
import Preloader from "./components/Preloader/Preloader";
// eslint-disable-next-line
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header/Header";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import { CursorProvider } from "./context/CursorContext";

// 1. Importe o Hero
import Hero from "./components/Hero/Hero";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // 2. Substitua o conteúdo 'main' pelo nosso componente Hero
  const mainContent = (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />

      {/* Podemos adicionar mais seções aqui depois */}
      {/* <div style={{ height: '100vh', background: '#222'}}>
        <h2 style={{padding: '5rem'}}>Outra Seção</h2>
      </div> */}
    </motion.main>
  );

  return (
    <CursorProvider>
      <CustomCursor />

      <AnimatePresence>
        {isLoading && (
          <Preloader onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Header />
          {mainContent}
        </>
      )}
    </CursorProvider>
  );
}

export default App;
