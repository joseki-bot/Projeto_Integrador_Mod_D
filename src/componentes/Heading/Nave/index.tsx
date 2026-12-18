import { style } from "./style";
import { Link } from "react-router-dom";

export function Nave() {
  return (
    <div className={`${style.nave} ${style.nave_Resp}`}>
      <nav>
        <div className={`${style.links} ${style.links_Resp}`}>
          
          <Link className={`${style.link} ${style.link_Resp}`} to="/">
            Inicio
          </Link>

          <Link className={`${style.link} ${style.link_Resp}`} to="/conversor">
            Conversor
          </Link>

          <Link className={`${style.link} ${style.link_Resp}`} to="/uteis">
            Úteis
          </Link>

          <Link className={`${style.link} ${style.link_Resp}`} to="/receitas/adm/adicionar">
              Adicionar
          </Link>

        </div>
      </nav>
    </div>
  );
}
