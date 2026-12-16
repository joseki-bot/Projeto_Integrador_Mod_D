import { style } from "./style";

type ModoPreparoProps = {
    Texto: string[];
};

export function ModoPreparo({ Texto }: ModoPreparoProps) {
    return (
        <div className={`${style.caixa} ${style.caixa_Resp}`}>
            <ol>
                {Texto.map((passo, i) => (
                    <div className={`${style.CaixaTexto} ${style.CaixaTexto_Resp}`}>

                        <li key={i} className={`${style.Lista} ${style.Lista_Resp}`}>
                            {passo}
                        </li>
                        
                    </div>
                ))}
            </ol>
        </div>
    );
}