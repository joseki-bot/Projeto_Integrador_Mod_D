=========================================
=== REGISTRO INICIADO NO DIA 3/12/26 ====
=========================================

    Estou fazendo este registro para anotar o que eu fiz no dia do projeto.

Isso ajuda a me localizar no que eu já fiz e em como era a minha ideia.

Esse projeto já tem bastante coisa, ele precisa de tudo o que o professor passou e tals. Eu comecei a parte gráfica há um tempo e já tenho, bem dizer, tudo pronto, mas somente a parte do celular. Ainda tenho que ajeitar para tablet e monitor e fazer o light mode.

O que eu comecei a fazer ontem (02/12/26) foi a parte do banco de dados. Está funcionando. Os dados que eu decidi salvar são:

nome_receita = autoexplicativo

onde_foi_pega = aqui é para dizer o formato em que eu achei a receita, se foi em um Reels, Short, TikTok, vídeo do YouTube, em um site etc.

nome_chef: isso é mais para o caso de vídeos, coloca o @ do cara que fez a receita

descricao: isso é mais sobre a minha experiência de como foi fazer a receita, estou com preguiça de refazê-la

quantidade_ingredientes: isso aqui é para os tipos de ingredientes que a receita leva, tipo limão, farinha, ovo. Ia ser isso, mas ia ficar muita coisa em um único item da lista, então agora é mais para colocar a soma de cada item individual

data_criacao = o dia em que eu fiz a receita

--
Para o meu eu do futuro: tem que testar o banco, colocando dados e tals, e LEMBRAR DE PEGAR O .ENV
===================================================================================

===================================================================================
09/12/2026
Voltei a fazer a parte visual, terminei de colocar o modo de preparo do bolo de laranja. Agora iniciei um novo folder em /componentes/Body/Imagem, aqui vou colocar a imagem de como ficou a minha receita.

--
19h50
Fiz a parte em que a foto da receita aparece no final do site. Vou começar a fazer a responsividade do site. Comecei com o iPhone 16 Pro Max, agora vou usar para tablet o iPad Pro 13.
===================================================================================

===================================================================================
10/12/26

--
14h38
Ontem fiz a responsividade de umas coisas, mas o commit não salvou o nome completo e eu esqueci de anotar aqui também. Mas, olhando o arquivo que eu mandei para o professor, foram os seguintes:

- Details (Body)
- Receita (Body)
- Rodape (Footer)
- Logo (Heading)
- Nave (Heading)
- R_404 (NotFound/Texto)
- Paragrafo (NotFound/Texto)

Vou finalizar os que faltam e ir anotando.

--
15h55
Fiz um novo arquivo no folder do padrão chamado texto.css. Ele vai servir para aumentar o tamanho dos textos usando o clamp, aplicando esse tamanho no global.

Também fiz a responsividade dos seguintes componentes:

- Imagem_Centro (NotFound/Texto)
- # Botao (NotFound)
  ===================================================================================

===================================================================================
14/12/26

--
16h18
Comecei a fazer a responsividade das páginas, fiz a de ingredientes (Body) e iniciei o ModoPreparo (Body).

--
21h03
Finalizei a responsividade do ModoPreparo para tablet.

--
21h45
Fiz a responsividade dos títulos, e agora vou iniciar a reorganização dos folders.
===================================================================================

===================================================================================
15/12/26

--
19h00
Terminei de fazer a responsividade para tablet vou iniciar a dos monitores

--
19h25
Fiz a responsividade para monitor do Folder do Heading

--
21h25
Terminei a responsividade, agora vou mexer no texto, vou colocar todo o tamanho dos texto que eu usei em um clamp
===================================================================================

===================================================================================
16/12/26

--
14h26
Troquei os rem do text para clamp nos Folders
Details, Ingredientes e iniceio o ModoPreparo

--
16h25
Terminei de fazer a substituição dos rem para clamps de todos os componetes, ainda tem uns rem perdidos
Vou começar fazer o back-end

--
20h00
Adicionei um novo item na tabela da receita(Back/apps/models), chamada Dados_receita, ela vai ser usada para colocar os ingredietes, modo de preparo em uma estrutura do json
Ex
{
"partes": [
{
"nome": "Massa",
"ingredientes": [
{
"nome": "Ovos",
"quantidade": 3,
"unidade": "unidades"
},
]
},
{
"nome": "Geleia",
"ingredientes": [
{
"nome": "Laranjas",
"quantidade": 4,
"unidade": "unidades"
}
]
}
],
"modo_preparo": [
{
"ordem": 1,
"descricao": "Preaqueça o forno a 180 °C."
},
{
"ordem": 2,
"descricao": "Bata os ovos, o óleo e a laranja."
}
]
}
===================================================================================

===================================================================================
17/12/26

--
19h15
Crei o banco de dados pelo docker e já conseguir colocar a tabela lá, vou colocar umas coisa para preencher a tabela

--
20h10
Crei os folder Adm/Cadastrar(componetes/Body) e Adm(paginas). Eles vão se a parte vizual onde vai ser cadastrada a receita
Ela vai pegar a receita e colocar em um .json, e nela eu mando para o banco de dados

--
20h57
Dentro do index(componentes/Body/Adm/cadastrar) eu coloquei os input, vão receber o nome da receira, partes, ingredientes, origen, chef data da criação e outras coisa

--
21h30
A lógica do formulário foi separada do arquivo index.tsx utilizando um chamado CadastroReceita.ts.

- useState: cria e controla os estados do formulário, armazenando o nome da receita e as partes cadastradas.
- nomeReceita: guarda o nome da receita digitado pelo usuário.
- partes: armazena uma lista com as partes da receita, como Massa, Calda e Recheio.
- adicionarParte(): adiciona uma nova área de preenchimento ao formulário.
- atualizarParte(): atualiza o nome ou os ingredientes de uma parte específica.
- map(): percorre a lista de partes e gera os campos correspondentes na tela.
- id: identifica cada parte individualmente, permitindo atualizar a parte correta e utilizar a propriedade key no React.
- index.tsx: fica responsável pela estrutura visual do formulário e pelos campos de entrada.
- # useCadastroReceita.ts: concentra a lógica e o gerenciamento dos dados do formulário.

/===================================================================================
18/12/26
--
10h53
Comecei a fazer a parte visual do cadastrar (src/componentes/Body/Adm), ainda falta adicionar as coisas coisas para serem cadastradas, mas vou iniciar a parte visual
===================================================================================

===================================================================================
22/12/26
--
17h00
Fiz a responsividade para tablet e monitores do Cadastrar (src/componentes/Body/Adm). Vou ver se amanhã eu começo a fazer para pegar as informação que for digitada e mandar para o banco
===================================================================================

===================================================================================
23/12/26

--
15h26
Começei a fazer as coisas para mandar oque o usúario digitou no Adicionar e mandar para o banco.
Fiz um post(Back/routes.js) para poder mandar oque foi escrevido para o banco
