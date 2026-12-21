import { useState } from "react";

export type ParteReceita = {
  id: number;
  nome: string;
  ingredientes: string;
};

export function usePartesReceita() {
  const [partes, setPartes] = useState<ParteReceita[]>([
    { id: 1, nome: "", ingredientes: "" },
  ]);

  function adicionarParte() {
    setPartes((estadoAnterior) => [
      ...estadoAnterior,
      { id: Date.now(), nome: "", ingredientes: "" },
    ]);
  }

  function atualizarParte(
    id: number,
    campo: "nome" | "ingredientes",
    valor: string
  ) {
    setPartes((estadoAnterior) =>
      estadoAnterior.map((parte) =>
        parte.id === id ? { ...parte, [campo]: valor } : parte
      )
    );
  }

  return {
    partes,
    adicionarParte,
    atualizarParte,
  };
}
