export const style = {
  Deta: `
    mt-10
    ml-4
    mr-4
  `,

  D2: `
    bg-[var(--Cor-Roxo)]
    rounded-2xl
    shadow-[0_0_15px_var(--Cor-Sombra)]
    overflow-hidden
  `,

  details: `
    w-full
  `,

  su: `
    flex
    items-center
    justify-center
    font-bold
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Titulo-Centro)]
    p-[0.6rem]
    cursor-pointer
  `,

  Conteudo: `
    grid
    grid-cols-2
    gap-[1.2rem]
    w-full
    p-[0.6rem]
    border-t
    border-[var(--Cor-Sombra)]
    bg-[var(--Bg-Link)]
    text-[var(--Cor-Fonte)]
  `,

  /* === RESPONSIVIDADE === */
  Deta_Resp: `
    md:px-10
    md:mt-15

    xl:px-50
  `,

  D2_Resp: `
    md:rounded-3xl
    md:shadow-[0_0_30px_var(--Cor-Sombra)]
  `,

  su_Resp: `
    md:text-[length:var(--Fonte-Titulo-Centro)]
    md:py-4
  `,

  Conteudo_Resp: `
    md:grid-cols-3
    md:gap-6
    md:p-5

    xl:grid-cols-5
    xl:gap-10
  `,
};
