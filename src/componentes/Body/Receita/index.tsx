import { style } from "./style";

type ReceitaProps = {
  nome: string;
  imagem: string;
};

export function Receita({ nome, imagem }: ReceitaProps) {
  return (
    <div className={`${style.Receita} ${style.Receita_Resp}`}>
      <div className={`${style.Texto} ${style.Texto_Resp}`}>
        <h3>{nome}</h3>
      </div>

      <div className={`${style.image} ${style.image_Resp}`}>
        <img
          className={`${style.imagem} ${style.imagem_Resp}`}
          src={imagem}
          alt={nome}
        />
      </div>
    </div>
  );
}
