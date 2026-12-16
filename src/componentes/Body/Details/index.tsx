import { style } from "./style";

type CategoriaProps = {
  titulo: string;
  children: React.ReactNode;
};

export function Details({ titulo, children }: CategoriaProps) {
  return (
    <div className={`${style.Deta} ${style.Deta_Resp}`}>
      <div className={`${style.D2} ${style.D2_Resp}`}>
        <details>
          
          <summary className={`${style.su} ${style.su_Resp}`}>
            {titulo}
          </summary>

          <div className={`${style.Conteudo} ${style.Conteudo_Resp}`}>
            {children}
          </div>

        </details>
      </div>
    </div>
  );
}
