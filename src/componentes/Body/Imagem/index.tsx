import { style } from "./style";

type ImagemProps = {
  nome: string;
  caminho: string;
};

export function Imagem({ nome, caminho }: ImagemProps) {
  return (
    <div className={style.caixa}>
      <div className={style.imagem}>
        <img src={caminho} alt={nome} className={style.img} />
      </div>
    </div>
  );
}
