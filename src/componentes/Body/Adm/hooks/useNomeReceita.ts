import { useState } from "react";

export function useNomeReceita() {
  const [nomeReceita, setNomeReceita] = useState("");

  return {
    nomeReceita,
    setNomeReceita,
  };
}
