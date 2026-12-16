export const style = {
  caixa: `
    w-full
    h-auto
    mt-10
    px-7
  `,

  imagem: `
    w-full
    h-auto
    flex
    justify-center
    items-center

    border-2
    border-[var(--Cor-Fonte)]
    rounded-3xl

    shadow-[0_0_20px_var(--Cor-Lilas-2)]

    overflow-hidden
  `,

  img: `
    w-full
    h-full
    object-cover
  `,

  /* === RESPONSIVIDADE === */
  caixa_Resp: `
    md:px-15
    md:mt-20
    
    xl:mt-30
    xl:px-100
  `,

  imagem_Resp: `
    md:border-4
  `,

  img_Resp: `
  `,
};
