// src/components/Hero/Hero.jsx
import styles from "./Hero.module.css";
import { useCursor } from "../../context/CursorContext";

// 1. Ícones de Seta (Chevrons mais abertos)
const ArrowLeft = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.75 19.5L8.25 12L15.75 4.5"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const ArrowRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.25 4.5L15.75 12L8.25 19.5"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Ícone de Share (mantém)
const ShareIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="18" cy="5" r="3"></circle>
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="19" r="3"></circle>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>
);

function Hero() {
  const { setCursorVariant } = useCursor();

  const handleMouseEnter = () => setCursorVariant("hover");
  const handleMouseLeave = () => setCursorVariant("default");

  return (
    <div className={styles.heroContainer}>
      <div className={styles.backgroundImage}></div>

      <div className={styles.uiLayer}>
        {/* --- CONTEÚDO CENTRAL --- */}
        <div className={styles.centerWrapper}>
          {/* 2. Título pequeno mais junto e sem opacidade */}
          <p
            className={styles.location}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Cieszyn, PL
          </p>

          <div className={styles.middleRow}>
            {/* Linha 1 */}
            <div className={styles.horizontalLine}></div>

            {/* Paginação */}
            <div
              className={styles.pagination}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              02 <span className={styles.divider}>|</span> 16
            </div>

            {/* Linha 2 */}
            <div className={styles.horizontalLine}></div>

            {/* Título Principal */}
            <h1 className={styles.title}>OPEN AIR MUSEUM</h1>

            {/* Linha 3 */}
            <div className={styles.horizontalLine}></div>

            {/* Setas de Navegação */}
            <div className={styles.navArrows}>
              <button
                className={styles.navArrow}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                aria-label="Previous Project"
              >
                <ArrowLeft />
              </button>
              <button
                className={styles.navArrow}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                aria-label="Next Project"
              >
                <ArrowRight />
              </button>
            </div>

            {/* Linha 4 */}
            <div className={styles.horizontalLine}></div>
          </div>

          {/* As linhas horizontais foram removidas */}
        </div>

        {/* --- CONTEÚDO DO RODAPÉ --- */}
        <div className={styles.bottomRow}>
          {/* Copyright */}
          <div
            className={styles.copyright}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            © 2001–2023 Copyright
          </div>

          {/* Botão Central */}
          <div className={styles.buttonWrapper}>
            <button
              className={styles.viewProjectButton}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              View Project
            </button>
          </div>

          {/* Follow Us */}
          <button
            className={styles.followButton}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Follow Us <ShareIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
