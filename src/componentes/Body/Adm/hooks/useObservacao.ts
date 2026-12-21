import { useState } from "react";

export function useObservacao() {
  const [Obs, setObs] = useState("");

  return {
    Obs,
    setObs,
  };
}
