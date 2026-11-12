import { style } from "./style";
import { Link } from "react-router-dom";

export function Nave() {
  return (
    <div className={style.nave}>
      <nav>
        
        <div className={style.links}>
          <Link className={style.link} to="/" >Inicio</ Link>
          <Link className={style.link} to="/conversor" >Conversor</Link>
          <Link className={style.link} to="/uteis" >Úteis</Link>
        </div>

      </nav>
    </div>
  );
}
