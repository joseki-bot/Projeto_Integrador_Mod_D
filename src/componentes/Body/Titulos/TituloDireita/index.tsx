import { style } from "./style";

type DireitaProps = {
    Titulo: string;
};

export function TituloDireita({ Titulo }: DireitaProps) {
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