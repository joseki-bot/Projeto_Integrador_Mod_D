
import { Rodape } from "../componentes/Footer/Rodape";
import { Logo } from "../componentes/Heading/Logo";
import { Nave } from "../componentes/Heading/Nave";
import Laranja from "../paginas/Receitas/Bolos/Laranja";


type TemplatesProps = {
  children: React.ReactNode;
};

export default function Templates({ children }: TemplatesProps) {
  return (
    <>
      <Logo />
      <Nave />

      <main>
        <Laranja />
      </main>

      <Rodape />
    </>
  );
}
