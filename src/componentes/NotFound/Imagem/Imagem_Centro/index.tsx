import { style } from "./style";

type ImgProps = {
  Caminho: string;
}

export default function Imgagem_Centro({Caminho}: ImgProps) {
  return (
    <>
        <div className={`${style.caixa} ${style.caixa_Resp}`}>

          <img className={`${style.imagem} ${style.imagem_Resp}`} src={Caminho} alt="" />

        </div>
    </>
  );
}
