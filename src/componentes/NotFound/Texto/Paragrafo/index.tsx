import { style } from "./style";

type ParaProps = {
  Texto: string;
};

export default function Paragrafo({ Texto }: ParaProps) {
  return (
    <>
      <div className={`${style.caixa} ${style.caixa_Resp}`}>
        <p className={`${style.t} ${style.t_Resp}`}>{Texto}</p>
      </div>
    </>
  );
}
