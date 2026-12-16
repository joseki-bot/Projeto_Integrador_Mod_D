export const style = {
  logo: `
    flex 
    flex-row 
    items-center 
    justify-center 
    gap-8 
    w-full 
    p-4 
    bg-[var(--Bg-Logo)] 
    text-[var(--Cor-Fonte)]
  `,

  imagem: `
    w-28 
    h-28
  `,

  texto: `
    font-bold 
    text-[length:var(--Fonte-Logo)]s
  `,


  /*=== RESPONSIVIDADE === */
  logo_Resp: `
    md:gap-10
    md:p-6

    xl:p-9
    xl:gap-7
  `,

  imagem_Resp: `
    xl:w-15
    xl:h-15
  `,

  texto_Resp: `
    md:text-[length:var(--Fonte-Logo)]

    xl:leading-9
  `,
};
