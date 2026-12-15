import { style } from "./style";

type EsquerdaProps = {
  Titulo: string;
};

export function TituloEsquerda({ Titulo }: EsquerdaProps) {
  return (
    <div className={`${style.caixa} ${style.caixa_Resp}`}>
      <div className={`${style.Titulo} ${style.Titulo_Resp}`}>
        <h2 className={`${style.T} ${style.T_Resp}`}>{Titulo}</h2>
      </div>
    </div>
  );
}
