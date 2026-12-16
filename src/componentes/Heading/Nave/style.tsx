export const style = {
  nave: `
    sticky 
    top-0 
    flex 
    flex-row 
    items-center 
    justify-center 
    w-full 
    p-4 
    bg-[var(--Bg-Nave)] 
    text-[var(--Cor-Fonte)] 
    rounded-b-2xl
  `,

  links: `
    flex 
    gap-[1.2rem]
  `,

  link: `
    text-[var(--Cor-Fonte)] 
    no-underline 
    bg-[var(--Bg-Link)] 
    border-2 
    border-solid 
    border-[var(--Cor-Fonte)] 
    rounded-2xl 
    p-2
  `,

  /*=== RESPONSIVIDADE === */

  nave_Resp: `
    md:rounded-b-3xl
  `,

  links_Resp: `
    md:gap-[2rem]
  `,

  link_Resp: `
    md:px-4
    md:py-2

    xl:px-2
    xl:py-1
    xl:text-[1rem]
  `,
};
