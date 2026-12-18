import { CirclePlus } from "lucide-react";
import { style } from "./style";
import { useCadastroReceita } from "./useCadastroReceita";

const {
  nomeReceita,
  setNomeReceita,
  partes,
  adicionarParte,
  atualizarParte,
} = useCadastroReceita();

  return(
    <div className={`${style.caixa} ${style.caixa_Resp}`}>
        <input 
            type="text" 
            id="Nova_Tarefa" 
            placeholder="Digite uma nova tarefa"
        ></input>
    </div>
  )
}