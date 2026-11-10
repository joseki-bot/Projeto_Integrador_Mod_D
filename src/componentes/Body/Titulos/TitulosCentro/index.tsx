import { style } from "./style";

type CentroProps = {
    Titulo: string;
};

export function TituloCentro({ Titulo }: CentroProps) {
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