export const style = {
  caixa: `
    flex
    w-full
    px-5
    mt-5
    text-[var(--Cor-Fonte)]
    text-center
  `,

  destaque: `
    flex
    flex-col
    items-center
    justify-center
    overflow-hidden
    gap-5
    w-full
    rounded-3xl
    border-3
    p-5
    bg-[var(--Cor-Ciano-2)]
  `,

  nome_r: `
    flex
    items-center
    justify-center
    text-center
    bg-[var(--Cor-Lilas-2)]
    rounded-2xl
    border-2
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte_Subtitulo)]
    px-2
    py-1
  `,

  zona_receita: `
    flex
    flex-col
    items-center
    justify-center
    w-full
  `,

  parte: `
    text-center
    bg-[var(--Cor-Lilas-2)]
    border-2
    rounded-2xl
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Lista)]
    px-2
    py-1
    mt-5
  `,

  item_parte: `
    flex
    flex-col
    items-center
    w-full
    gap-1
  `,

  ingredientes: `
    text-center
    bg-[var(--Cor-Lilas-2)]
    rounded-2xl
    border-2
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Lista)]
    px-2
    py-1
    mt-3
  `,

  botao: `
  `,

  b: `
    text-[length:var(--Fonte-Titulo-Centro)]
  `,

  plataforma: `
    text-center
    bg-[var(--Cor-Lilas-2)]
    rounded-2xl
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Lista)]
    px-2
    py-1
  `,

  opcao_plataforma: `
    border-2
    text-[length:var(--Fonte-Botao)]
  `,

  outros: `
    flex
    flex-row
    justify-center
    items-center
    w-full
    gap-3
  `,

  AA: `
    flex-1
    min-w-0
    bg-[var(--Cor-Lilas-2)]
    rounded-2xl
    px-2
    py-1
  `,

  nome_chef: `
    w-full
    min-w-0
    bg-transparent
    text-center
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Lista)]
    outline-none
  `,

  data: `
    w-full
    min-w-0
    bg-transparent
    text-center
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Lista)]
    outline-none
  `,

  obs: `
    flex
    w-full
    justify-center
    items-center
  `,

  obser: `
    w-full
    bg-[var(--Cor-Lilas-2)]
    rounded-2xl
    px-2
    py-1
    text-center
    text-[var(--Cor-Fonte)]
    text-[length:var(--Fonte-Lista)]
    outline-none
  `,

  aviso_ingredientes: `
    w-full
    text-center
    text-red-500
    text-sm
    font-semibold
  `,

  // === RESPONSIVIDADE ===

  caixa_Resp: `
    md:px-15
    md:mt-10

    xl:px-25
  `,

  destaque_Resp: `
    md:p-10
    md:gap-7

    xl:gap-10
  `,

  nome_r_Resp: `
    md:px-3
    md:py-2

    xl:text-[length:var(--Fonte-Titulo-Centro)]
  `,

  zona_receita_Resp: `
    md:grid
    md:grid-cols-2
    md:gap-y-5

    xl:grid-cols-3
  `,

  parte_Resp: `
    xl:text-[length:var(--Fonte-H2)]
  `,

  item_parte_Resp: `
  `,

  ingredientes_Resp: `
    xl:text-[length:var(--Fonte-H2)]
    xl:p-5
  `,

  botao_Resp: `
  `,

  b_Resp: `
    md:size-10

    xl:mt-3
  `,

  plataforma_Resp: `
  `,

  opcao_plataforma_Resp: `
    xl:text-[length:var(--Fonte-H2)]
  `,

  outros_Resp: `
    md:gap-10
    md:px-10

    xl:px-20
    xl:gap-25
  `,

  AA_Resp: `
  `,

  nome_chef_Resp: `
    xl:py-1
    xl:text-[length:var(--Fonte-H3)]
  `,

  data_Resp: `
    xl:py-1
    xl:flex
    xl:w-full
    xl:justify-center
    xl:items-center
    xl:text-[length:var(--Fonte-H3)]
  `,

  obs_Resp: `
    md:px-10

    xl:px-20
  `,

  obser_Resp: `
    xl:p-3
    xl:text-[length:var(--Fonte-H2)]
  `,
};