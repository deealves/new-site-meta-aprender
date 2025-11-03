// src/context/CursorContext.jsx

import { createContext, useState, useContext } from "react";

// 1. Cria o Contexto
const CursorContext = createContext();

// 2. Cria o "Provedor" (o componente que vai gerenciar o estado)
export function CursorProvider({ children }) {
  const [cursorVariant, setCursorVariant] = useState("default");

  const value = { cursorVariant, setCursorVariant };

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

// 3. Cria um "Hook" customizado para facilitar o uso
// eslint-disable-next-line
export function useCursor() {
  return useContext(CursorContext);
}
