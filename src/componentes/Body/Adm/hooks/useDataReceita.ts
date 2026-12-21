import { useState } from "react";

export function useDataReceita() {
  const [data, setData] = useState("");

  return {
    data,
    setData,
  };
}
