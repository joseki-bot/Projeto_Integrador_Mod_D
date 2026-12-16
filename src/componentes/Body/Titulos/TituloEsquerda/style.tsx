export const style = {
  caixa: `
    flex
    flex-col
    items-start
    justify-start
    w-full

    px-5
    mt-4
  `,

  Titulo: `
    flex
    w-full
    items-center
    justify-star
    text-[length:var(--Fonte-Titulo-Secao)]
    font-bold
  `,

  T: `
    bg-[var(--Cor-Lilas-2)]
    text-[var(--Cor-Roxo-Claro)]
    text-left

    border-2
    border-[var(--Cor-Roxo-Claro)]
    rounded-2xl

    px-2
    py-1
  `,

  /* === RESPONSIVIDADE === */
  caixa_Resp: `
    md:pl-7

    xl:pl-60
    xl:mt-10
  `,

  Titulo_Resp: `
  `,

  T_Resp: `
    md:text-[length:var(--Fonte-Titulo-Secao)]
    md:px-3
    md:py-2
    md:border-3
  `,
};
