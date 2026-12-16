export const style = {
  caixa: `
    flex
    flex-col
    items-center
    justify-center
    w-full

    px-3
    mt-3
    `,

  CaixaTexto: `
    flex
    w-full
    px-3
    py-2
    mb-3
    text-[length:var(--Fonte-Preparo)]

    bg-[var(--Cor-Ciano-2)]
    text-[var(--Cor-Fonte)]

    border-2
    border-[var(--Cor-Fonte)]
    rounded-2xl
  `,

  Numero: `
    flex
    shrink-0
    items-center
    justify-center
    font-bold
  `,

  Lista: `
    list-decimal
    list-inside
    pl-6
  `,

  /* === RESPONSIVIDADE === */
  caixa_Resp: `
    md:px-15

    xl:px-60

  `,

  CaixaTexto_Resp: `
    md:text-[1.5rem]
    md:mt-4
    md:border-3
    md:leading-7
    md:py-3
    md:px-5

    xl:mb-7
    xl:p-5
  `,

  Lista_Resp: `
    md:w-full


  `,
};
