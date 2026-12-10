import { style } from "./style";

type ImagemProps = {
  nome: string;
  caminho: string;
};

export function Img_Receita({ nome, caminho }: ImagemProps) {
  return (
    <div className={`${style.caixa} ${style.caixa_Resp}`}>
      <div className={`${style.imagem} ${style.imagem_Resp}`}>
        <img
          src={caminho}
          alt={nome}
          className={`${style.img} ${style.img_Resp}`}
        />
      </div>
    </div>
  );
}
