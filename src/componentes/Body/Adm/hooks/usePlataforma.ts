import { useState } from "react";

const OPCOES_PLATAFORMA = ["Short", "Reels", "TikTok", "Outros"];

export function usePlataforma() {
  const [plataformaSelecionada, setPlataformaSelecionada] = useState("");
  const [outraPlataforma, setOutraPlataforma] = useState("");

  // Se a pessoa escolher "Outros", usa o texto digitado.
  // Caso contrário, usa a opção selecionada.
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
