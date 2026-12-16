export const style = {
    caixa: `
        flex
        items-center
        justify-center
        mt-7
        w-full
        text-[var(--Cor-Fonte)]
    `,

    botao: `
        flex
        items-center
        justify-center
        gap-2
        py-5
        px-3
        rounded-3xl
        border-2
        bg-[var(--Bg-Link)]

    `,

    texto: `
        flex
        items-center
        gap-1
    `,


    /* === RESPONSIVIDADE === */
    caixa_Resp:`
    `,

    botao_Resp:`
        md:px-4
        md:py-4
    `,

    texto_Resp:`
        md:gap-3
        md:text-[length:var(--Fonte-Botao)]
    `,
};