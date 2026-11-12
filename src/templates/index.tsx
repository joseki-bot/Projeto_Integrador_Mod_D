import { Outlet } from "react-router-dom";

import { Rodape } from "../componentes/Footer/Rodape";
import { Logo } from "../componentes/Heading/Logo";
import { Nave } from "../componentes/Heading/Nave";

export default function Templates() {
  return (
    <>
      <Logo />
      <Nave />

      <main>
        <Outlet />
      </main>

      <Rodape />
    </>
  );
}
