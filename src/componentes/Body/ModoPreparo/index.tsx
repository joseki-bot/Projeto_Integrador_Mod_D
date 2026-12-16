import { style } from "./style";

type ModoPreparoProps = {
  Texto: string[];
};

export function ModoPreparo({ Texto }: ModoPreparoProps) {
  return (
    <div className={`${style.caixa} ${style.caixa_Resp}`}>

      <ol className={`${style.Lista} ${style.Lista_Resp}`}>

        {Texto.map((passo, i) => (
          <li key={i} className={`${style.CaixaTexto} ${style.CaixaTexto_Resp}`}>

            <span className={`${style.Numero} ${style.Numero_Resp}`}>{i + 1}.</span>
            <span>{passo}</span>
            
          </li>
        ))}

      </ol>

    </div>
  );
}
