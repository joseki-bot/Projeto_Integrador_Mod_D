import { CirclePlus } from "lucide-react";
import { style } from "./style";

/* type CategoriaProps = {
  titulo: string;
  children: React.ReactNode;
};
*/

export function Cadstrar(/*{ titulo, children }: CategoriaProps*/) {
  return (
    <div className={`${style.caixa} ${style.caixa_Resp}`}>

        <div className={`${style.nome_r} ${style.nome_r_Resp}`}>
            <input 
                type="text" 
                id="Nome_Receita" 
                placeholder="Digite o nome da receita"
            ></input>
        </div>

        <div className={`${style.zona_receita} ${style.zona_receita_Resp}`}>
            
            <div className={`${style.parte} ${style.parte_Resp}`}>
                <input 
                    type="text" 
                    id="Parte" 
                    placeholder="Digite o nome da parte da receita"
                ></input>
            </div>

            <div className={`${style.ingredientes} ${style.ingredientes_Resp}`}>
                <input 
                    type="text" 
                    id="Ingredientes" 
                    placeholder="Digite o nome da receita"
                ></input>
            </div>

        </div>
        

            <CirclePlus />


    </div>
  );
}
