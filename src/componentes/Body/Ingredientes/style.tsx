export const style = {
  caixa: `
    flex
    justify-center 
    gap-6 
    flex-wrap
    mt-5
    text-[var(--Cor-Fonte)]
  `,

  Titulo:`
    flex
    w-full
    items-center
    justify-center
    text-[length:var(--Fonte-Titulo-Centro)]
    font-bold
  `,

  T:`
    border-4
    border-[var(--Cor-Fonte)]
    rounded-2xl
    px-3
    py-2
    bg-[var(--Cor-Lilas)]
    text-[var(--Cor-Roxo-Escuro)]
  `,

  AreaIngredientes: `
    grid
    grid-cols-2
    mx-5
    gap-5
    
`,

Ingrediente: `
  flex
  flex-col
  
  bg-[var(--Cor-Ciano-2)]
  
  border-3
  rounded-3xl
  px-4
  py-3
  text-[length:var(--Fonte-Ingrediente)]
`,

IngredienteLargo: `
    col-span-2
`,

Ti_Ingrediente: `
  flex
  w-full
  items-center
  justify-center  

  font-bold
  text-[length:var(--Fonte-Titulo-Secao)]
`,

Lista: `
  mt-2
  list-disc
  pl-5
  space-y-2
  text-[length:var(--Fonte-Ingrediente)]
  leading-7
`,

subtitulo:`
  font-bold
  pt-2
`,

IngredienteCentralizado: `
  col-span-2
  w-1/2
  justify-self-center

`,

/* === RESPONSIVIDADE === */

  caixa_Resp:`
    xl:gap-10
    xl:px-60
  `,

  Titulo_Resp:`
  `,

  T_Resp:`
    md:text-[length:var(--Fonte-Titulo-Centro)]
    md:border-5
  `,

  AreaIngredientes_Resp:`
    md:mx-15

    xl:gap-10
    xl:grid-cols-3
  `,

  Ingrediente_Resp:`
    md:border-4
  `,

  IngredienteLargo_Resp: `
    xl:col-span-3
    xl:w-2/3
    xl:justify-self-center
    
`,

  Ti_Ingrediente_Resp:`
    md:text-[length:var(--Fonte-Titulo-Secao)]

    xl:text-[2.2rem]
  `,

  Lista_Resp:`
    md:text-[length:var(--Fonte-Lista)]
    md:space-y-5
    md:leading-7
  `,

  subtitulo_Resp:`
    md:text-[length:var(--Fonte-Media)]
    md:mb-1

    xl:text-[length:var(--Fonte_Subtitulo)]
  `,

  IngredienteCentralizado_Resp: `
    xl:col-span-1
    xl:w-full
  `,

};