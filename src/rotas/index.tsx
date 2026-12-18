import { BrowserRouter, Route, Routes } from "react-router-dom";
import Templates from "../templates";
import { Inicio } from "../paginas/Inicio";
import NotFound from "../paginas/NotFound";
import Add from "../paginas/Adm"

import Laranja from "../paginas/Receitas/Bolos/Laranja";

export function MainRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Templates />}>
          <Route path="/" element={<Inicio />} />
          <Route path="*" element={<NotFound />} />

           <Route path="/receitas/adm/adicionar" element={<Add />} />

          <Route path="/receitas/bolos/laranja" element={<Laranja />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
