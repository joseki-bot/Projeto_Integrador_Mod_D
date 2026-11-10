import { style } from "./style";

type ModoPreparoProps = {
    Texto: string[];
};

export function ModoPreparo({ Texto }: ModoPreparoProps) {
    return (
        <div className={style.caixa}>
            <ol>
                {Texto.map((passo, i) => (
                    <div className={style.CaixaTexto}>
                        <li key={i} className={style.Lista}>
                            {passo}
                        </li>
                    </div>
                ))}
            </ol>
        </div>
    );
}