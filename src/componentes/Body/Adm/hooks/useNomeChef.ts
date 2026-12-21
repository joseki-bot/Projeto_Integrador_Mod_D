import { useState } from "react";

export function useNomeChef() {
  const [nomeChef, setNomeChef] = useState("");

  return {
    nomeChef,
    setNomeChef,
  };
}
