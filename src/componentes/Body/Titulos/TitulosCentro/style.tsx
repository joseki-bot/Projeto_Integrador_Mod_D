export const style = {
  caixa: `
        flex
        flex-col
        items-center
        justify-center
        w-full

        px-5
        mt-10
    `,

  Titulo: `
    flex
    w-full
    items-center
    justify-center
    text-[length:var(--Fonte-Titulo-Centro)]
    font-bold
  `,

  T: `
    border-4
    border-[var(--Cor-Fonte)]
    rounded-2xl
    px-3
    py-2
    bg-[var(--Cor-Lilas)]
    text-[var(--Cor-Roxo-Escuro)]
  `,

  /* === RESPONSIVIDADE === */
  caixa_Resp: `
    md:mt-12
  `,

  Titulo_Resp: `
    `,

  T_Resp: `
    md:text-[length:var(--Fonte-Titulo-Centro)]
    md:px-5
    md:py-3
    md:border-6
    `,
};
