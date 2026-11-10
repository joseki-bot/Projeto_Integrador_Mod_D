import { ModoPreparo } from "../../../../componentes/Body/ModoPreparo";
import { TituloEsquerda } from "../../../../componentes/Body/Titulos/TituloEsquerda";
import { TituloCentro } from "../../../../componentes/Body/Titulos/TitulosCentro";


export function Laranja_ModoPreparo() {
  const Passos = [
    "Preaqueça o forno a 180 °C.",
    "Misture os ovos com o açúcar.",
    "Acrescente a farinha e misture.",
    "Adicione o fermento.",
    "Leve ao forno por 40 minutos."
  ];

  return (
      <>  
        <TituloCentro Titulo="Modo de Preparo:" />
  
        <TituloEsquerda Titulo = "Massa:" />
  
        <ModoPreparo Texto={Passos} />
      </>
    );

}