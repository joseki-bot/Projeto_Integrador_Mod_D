import { Copyright } from "lucide-react";
import { style } from "./style";

export function Rodape() {
  return (
    <div className={`${style.pe} ${style.pe_Resp}`}>
      <footer>
        <div className={`${style.texto} ${style.texto_Resp}`}>
          <h3>TODOS OS DIREITOS RESERVADOS</h3>
          <h3 className={style.T}>
            José <Copyright />
          </h3>
        </div>
      </footer>
    </div>
  );
}
