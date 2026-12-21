import { useState } from "react";

const OPCOES_PLATAFORMA = ["Short", "Reels", "TikTok", "Outros"];

export function usePlataforma() {
  const [plataformaSelecionada, setPlataformaSelecionada] = useState("");
  const [outraPlataforma, setOutraPlataforma] = useState("");

  const valorPlataforma =
    plataformaSelecionada === "Outros"
      ? outraPlataforma
      : plataformaSelecionada;

  return {
    opcoesPlataforma: OPCOES_PLATAFORMA,
    plataformaSelecionada,
    setPlataformaSelecionada,
    outraPlataforma,
    setOutraPlataforma,
    valorPlataforma,
  };
}
