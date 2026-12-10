import type { ReactNode } from "react";
import { style } from "./style";


type BotProps = {
  Texto: string;
  Icone?: ReactNode;
}

export default function Botao({Icone, Texto}: BotProps) {
  return (
    <>
        <div className={`${style.caixa} ${style.caixa_Resp}`}>

          <button className={`${style.botao} ${style.botao_Resp}`}>
            
            <h3 className={`${style.texto} ${style.texto_Resp}`}>
                {Icone} {Texto} 
            </h3>

          </button>

        </div>
    </>
  );
}
