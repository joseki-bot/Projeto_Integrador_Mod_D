/*=== PÁGINA INICIO === */
import { Link } from "react-router-dom";

import { Details } from "../../componentes/Body/Details";
import { Receita } from "../../componentes/Body/Receita";
/*import styles from "./styles.module.css";*/

export function Inicio() {
  return (
    <div className="a">
      
      <Details titulo="Bolos">
        
        <Link to= "/receitas/bolos/laranja">
          <Receita 
            nome="Bolo de Laranja"
            imagem="./receita/bolo/Laranja.png">
          </Receita>
        </Link>

        <Receita 
          nome="Bolo de Laranja"
          imagem="./receita/bolo/Laranja.png">
        </Receita>
                
      </Details> 


    </div>
  );
}
