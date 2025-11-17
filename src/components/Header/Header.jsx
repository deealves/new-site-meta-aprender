// src/components/Header/Header.jsx

import { useState } from "react";
import styles from "./Header.module.css"; // Importa nossos estilos
// eslint-disable-next-line
import { motion, AnimatePresence } from "framer-motion";
import { useCursor } from "../../context/CursorContext";

function Header() {
  // Estado para controlar o menu mobile (aberto/fechado)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { setCursorVariant } = useCursor();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Variantes para a animação do menu mobile
  // eslint-disable-next-line
  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      y: -20, // Começa um pouco acima
      transition: { duration: 0.3 },
    },
    visible: {
      opacity: 1,
      y: 0, // Desliza para a posição
      transition: { duration: 0.3 },
    },
  };

  return (
    <>
      <header className={styles.header}>
        <div
          className={styles.logo}
          // 3. Adicione os eventos ao Logo também
          onMouseEnter={() => setCursorVariant("hover")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          <a href="/">Meta Aprender</a>
        </div>

        {/* Navegação Desktop */}
        <nav className={styles.navDesktop}>
          <ul>
            <li>
              {/* 4. Adicione os eventos em CADA link */}
              <a
                href="/sobre"
                onMouseEnter={() => setCursorVariant("hover")}
                onMouseLeave={() => setCursorVariant("default")}
              >
                Material
              </a>
            </li>
            <li>
              <a
                href="/cursos"
                onMouseEnter={() => setCursorVariant("hover")}
                onMouseLeave={() => setCursorVariant("default")}
              >
                Avaliações
              </a>
            </li>
            <li>
              <a
                href="/contato"
                onMouseEnter={() => setCursorVariant("hover")}
                onMouseLeave={() => setCursorVariant("default")}
              >
                Suporte
              </a>
            </li>
          </ul>
        </nav>

        {/* Botão Hamburger (vamos fazer ele interagir também) */}
        <button
          className={`${styles.hamburger} ${
            isMobileMenuOpen ? styles.isOpen : ""
          }`}
          onClick={toggleMobileMenu}
          aria-label="Abrir menu"
          // 3. Adicione os eventos ao Hamburger
          onMouseEnter={() => setCursorVariant("hover")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          {/* --- CORREÇÃO AQUI --- */}
          <div className={styles.line}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
        </button>
      </header>

      {/* Menu Mobile (overlay) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            className={styles.navMobile}
            // ... (variantes e props) ...
          >
            <ul>
              <li>
                {/* 4. Adicione os eventos nos links do mobile também */}
                <a
                  href="/sobre"
                  onClick={toggleMobileMenu}
                  onMouseEnter={() => setCursorVariant("hover")}
                  onMouseLeave={() => setCursorVariant("default")}
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="/cursos"
                  onClick={toggleMobileMenu}
                  onMouseEnter={() => setCursorVariant("hover")}
                  onMouseLeave={() => setCursorVariant("default")}
                >
                  Cursos
                </a>
              </li>
              <li>
                <a
                  href="/contato"
                  onClick={toggleMobileMenu}
                  onMouseEnter={() => setCursorVariant("hover")}
                  onMouseLeave={() => setCursorVariant("default")}
                >
                  Contato
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
