import { style } from "./style";

type Ingrediente = {
    titulo: string;
    largo?: boolean;
    centralizado?: boolean;
    ingredientes: (string | Subdivisao)[];
};

type Subdivisao = {
    subtitulo: string;
    ingredientes: string[];
}; 

type Props = {
    Partes: Ingrediente[];
};

export default function Ingredientes({ Partes }: Props) {
    return (
        <section>
            <div className={`${style.caixa} ${style.caixa_Resp}`}>

                <div className={`${style.Titulo} ${style.Titulo_Resp}`}>
                    <h1 className={`${style.T} ${style.T_Resp}`}>INGREDIENTES:</h1>
                </div>

                <div className={`${style.AreaIngredientes} ${style.AreaIngredientes_Resp}`}>
                    {Partes.map((parte, index) => (

                        <div
                            key={index}
                            className={`
                                ${style.Ingrediente}
                                ${style.Ingrediente_Resp}

                                ${parte.largo ? style.IngredienteLargo : ""}
                                ${parte.largo ? style.IngredienteLargo_Resp : ""}

                                ${parte.centralizado ? style.IngredienteCentralizado : ""}
                                ${parte.centralizado ? style.IngredienteCentralizado_Resp : ""}
                            `}
                        >

                            <h2 className={`${style.Ti_Ingrediente} ${style.Ti_Ingrediente_Resp}`}>
                                {parte.titulo}
                            </h2>

                            <ul className={`${style.Lista} ${style.Lista_Resp}`}>
                                {parte.ingredientes.map((ingrediente, i) => (
                                    <li key={i}>
                                        {typeof ingrediente === "string" ? (
                                            ingrediente
                                        ) : (
                                            <>
                                                <h3 className={`${style.subtitulo} ${style.subtitulo_Resp}`}>
                                                    {ingrediente.subtitulo}
                                                </h3>

                                                <ul>
                                                    {ingrediente.ingredientes.map((item, j) => (
                                                        <li key={j}>{item}</li>
                                                    ))}
                                                </ul>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}