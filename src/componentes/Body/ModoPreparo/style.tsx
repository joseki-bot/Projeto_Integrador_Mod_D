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
    mr-3
  `,

  Lista: `
    list-decimal
    list-inside
  `,

  /* === RESPONSIVIDADE === */
  caixa_Resp: `
    md:px-15

    xl:px-60

  `,

  CaixaTexto_Resp: `
    md:mt-4
    md:border-3
    md:leading-7
    md:py-3
    md:px-5
    md:text-[2vh]


    xl:mb-7
    xl:p-5
  `,

  Lista_Resp: `
    md:w-full
  `,

  Numero_Resp:`
    md:mr-5
    md:text-[length:var(--Fonte-Numero)]
  `,
};
