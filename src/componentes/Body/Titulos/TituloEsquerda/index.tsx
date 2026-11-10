import { style } from "./style";

type EsquerdaProps = {
    Titulo: string;
};

export function TituloEsquerda({ Titulo }: EsquerdaProps) {
    return (
        <div className={style.caixa}>
            <div className={style.Titulo}>
                <h2 className= {style.T}>
                    {Titulo}
                </h2>
            </div>
        </ div>
    );
}