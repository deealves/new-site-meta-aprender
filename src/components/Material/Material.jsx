// src/components/Material/Material.jsx
import { useEffect, useState } from 'react';
import styles from './Material.module.css';
import { useCursor } from '../../context/CursorContext';
import { motion } from 'framer-motion';

// 1. Importe o novo slider
import EstruturadosSlider from '../EstruturadosSlider/EstruturadosSlider';

// --- Variantes de Animação para o Hover/Clique ---
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } }
};
const buttonVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

// --- COMPONENTE TeacherCard (O seu código, sem mudanças) ---
const TeacherCard = ({ img, nome, cargo }) => {
  const { setCursorVariant } = useCursor();
  const [isTapped, setIsTapped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseEnter = () => setCursorVariant('hover');
  const handleMouseLeave = () => setCursorVariant('default');

  const handleClick = () => {
    if (isMobile) {
      setIsTapped(!isTapped);
    }
  };

  return (
    <motion.div
      className={styles.teacherCard}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileHover={!isMobile ? "visible" : ""}
      animate={isMobile && isTapped ? "visible" : "hidden"}
      initial="hidden"
    >
      <div className={styles.imageContainer}>
        <img src={img} alt={nome} />
        <motion.div
          className={styles.hoverOverlay}
          variants={overlayVariants}
        />
        <motion.div
          className={styles.accessButtonContainer}
          variants={buttonVariants}
        >
          <button className={styles.accessButton}>Acessar</button>
        </motion.div>
      </div>
      <div className={styles.teacherInfo}>
        <h3>{nome}</h3>
        <p>{cargo}</p>
      </div>
    </motion.div>
  );
};
// --- FIM DO TeacherCard ---

// 2. O BookCard foi MOVIDO para o EstruturadosSlider.jsx

// 3. Crie os dados para o slider de livros
const bookSlides = [
  { id: 1, image: "/images/1º Ano.png", title: "Aventuras do 1º Ano" },
  { id: 2, image: "/images/2º Ano.png", title: "2º Ano Anos Iniciais" },
  // Adicione mais slides aqui para o loop funcionar
  { id: 3, image: "/images/1º Ano.png", title: "Aventuras do 1º Ano 2" },
  { id: 4, image: "/images/2º Ano.png", title: "2º Ano Anos Iniciais 2" }
];


function Material() {
  const { setCursorVariant } = useCursor();

  useEffect(() => {
    const timer = setTimeout(() => {
      setCursorVariant('default');
    }, 1300);
    return () => clearTimeout(timer);
  }, [setCursorVariant]);

  return (
    <div className={styles.materialContainer}>
      
      <section className={styles.section}>
        <h2>MATERIAL</h2>
        <p className={styles.subtitle}>Seção de materiais por série</p>
        <div className={styles.grid}>
          <TeacherCard img="/images/adamara.png" nome="ADAMARA RAMALHO" cargo="Formadora" />
          <TeacherCard img="/images/shirley.png" nome="SHIRLEY VALÉRIA" cargo="Formadora" />
          <TeacherCard img="/images/maria.png" nome="MARIA JOSÉ FELIX" cargo="Formadora" />
          <TeacherCard img="/images/lyandra.png" nome="LYANDRA LETÍCIA" cargo="Formadora" />
        </div>
      </section>
      
      <section className={styles.section}>
        <h2>ESTRUTURADOS</h2>
        <p className={styles.subtitle}>Seção de materiais estruturados</p>
        
        {/* 4. Renderize o novo componente de slider */}
        <EstruturadosSlider slides={bookSlides} />

      </section>
    </div>
  );
}

export default Material;