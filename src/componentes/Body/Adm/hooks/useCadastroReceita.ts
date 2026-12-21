import { useNomeReceita } from "./useNomeReceita";
import { usePartesReceita } from "./usePartesReceita";
import { usePlataforma } from "./usePlataforma";

export function useCadastroReceita() {
  const nome = useNomeReceita();
  const partes = usePartesReceita();
  const plataforma = usePlataforma();

  return {
    ...nome,
    ...partes,
    ...plataforma,
  };
}
