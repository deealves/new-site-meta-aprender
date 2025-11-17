// src/App.jsx
import { useState } from 'react';
import './index.css';
import Preloader from './components/Preloader/Preloader';
import { BrowserRouter } from 'react-router-dom';
// eslint-disable-next-line
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header/Header';
import CustomCursor from './components/CustomCursor/CustomCursor';
import { CursorProvider } from './context/CursorContext';
import Hero from './components/Hero/Hero';
import AnimatedRoutes from './AnimatedRoutes';

// --- 1. ADICIONE ISSO AQUI ---
// Defina os dados dos seus slides.
// (Use os caminhos para AS SUAS IMAGENS na pasta /public/images/)
const slidesData = [
  {
    id: 1,
    image: '/images/hero-1.jpg', // A imagem do garoto que você está usando
    location: 'Patos, PB',
    title: 'O SEGREDO DA EDUCAÇÃO'
  },
  {
    id: 2,
    image: '/images/hero-2.jpg', // Coloque sua segunda imagem aqui
    location: 'Patos, PB',
    title: 'TRANSFORMA VIDAS'
  },
  {
    id: 3,
    image: '/images/hero-3.jpg', // Coloque sua terceira imagem aqui
    location: 'Patos, PB',
    title: 'GARANTE FUTURO'
  }
];
// ------------------------------

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <CursorProvider>
      <BrowserRouter>
        <CustomCursor />
        
        <AnimatePresence>
          {isLoading && (
            // --- A CORREÇÃO ESTÁ AQUI ---
            // Nós precisamos passar os 'slides' para o Preloader
            <Preloader 
              slides={slidesData} 
              onLoadingComplete={() => setIsLoading(false)} 
            />
          )}
        </AnimatePresence>
        
        <Header />
        
        {!isLoading && <AnimatedRoutes slides={slidesData} />}

      </BrowserRouter>
    </CursorProvider>
  );
}

export default App;