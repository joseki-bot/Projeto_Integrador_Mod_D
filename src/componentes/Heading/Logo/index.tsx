import { style } from "./style";

export function Logo() {
  return (
    <div className={`${style.logo} ${style.logo_Resp}`}>
      <div className={`${style.imagem} ${style.imagem_Resp}`}>
        <img
          className="w-full h-full object-contain"
          src="/logo/Logo_B.png"
          alt="Logo Diário de Receitas"
        />
      </div>

      <div>
        <h1 className={`${style.texto} ${style.texto_Resp}`}>
          DIÁRIO DE <br /> RECEITAS
        </h1>
      </div>
      
    </div>
  );
}
