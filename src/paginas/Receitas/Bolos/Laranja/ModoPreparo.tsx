import { Img_Receita } from "../../../../componentes/Body/Img_Receita";
import { ModoPreparo } from "../../../../componentes/Body/ModoPreparo";
import { TituloDireita } from "../../../../componentes/Body/Titulos/TituloDireita";
import { TituloEsquerda } from "../../../../componentes/Body/Titulos/TituloEsquerda";
import { TituloCentro } from "../../../../componentes/Body/Titulos/TitulosCentro";

export function Laranja_ModoPreparo() {
  const Massa = [
    "Preaqueça o forno a 180 °C.",
    "Retire o miolo branco central da laranja e as sementes, mantendo a casca.",
    "No liquidificador, bata os ovos, o óleo e a laranja com casca. Não precisa bater excessivamente.",
    "Em uma tigela, misture a farinha de trigo peneirada e o açúcar.",
    "Acrescente a mistura do liquidificador e o suco de laranja.",
    "Misture até obter uma massa homogênea.",
    "Adicione o fermento químico por último e misture delicadamente.",
    "Despeje a massa em uma forma untada e levemente enfarinhada.",
    "Leve ao forno preaquecido a 180 °C por aproximadamente 30 a 40 minutos.",
  ];

  const Calda = [
    "Em uma panela, coloque a água, o açúcar, o pau de canela e os anis-estrelados.",
    "Leve ao fogo até começar a ferver.",
    "Após atingir a fervura, conte 3 minutos.",
    "Desligue o fogo e reserve a calda.",
  ];

  const Geleia = [
    "Em uma panela, coloque o suco das laranjas, o açúcar e o amido de milho.",
    "Misture bem até dissolver completamente o amido.",
    "Leve ao fogo médio, mexendo continuamente.",
    "Cozinhe até atingir a consistência desejada.",
    "Desligue o fogo e deixe amornar antes de utilizar na cobertura.",
  ];

  const Confic = [
    "Lave bem as laranjas.",
    "Corte as laranjas em fatias uniformes, mantendo a casca.",
    "Coloque as fatias em uma panela com água e leve ao fogo.",
    "Deixe ferver por aproximadamente 10 minutos.",
    "Escorra a água do cozimento.",
    "Prepare a primeira calda misturando 1 xícara de açúcar cristal com 3 xícaras de água.",
    "Prepare a segunda calda misturando 1 xícara de açúcar com 3 xícaras de água.",
    "Prepare a calda final misturando 2 xícaras de açúcar com 5½ xícaras de água.",
    "Na última calda, acrescente pasta de baunilha e ácido cítrico para equilibrar o dulçor, conforme desejado.",
    "Transfira as fatias de laranja para as caldas, seguindo a sequência de preparo, deixando cozinhar delicadamente.",
    "Na etapa final, mantenha as fatias na calda até ficarem translúcidas e bem confitadas.",
    "Deixe descansar por aproximadamente 12 horas na calda final.",
    "Retire cuidadosamente as fatias e utilize na decoração do bolo.",
  ];

  const Finalizar = [
    "Espere o bolo esfriar antes de iniciar a finalização.",
    "Faça pequenos furos na superfície do bolo utilizando um garfo.",
    "Regue o bolo gradualmente com a calda de laranja, permitindo que ela penetre na massa.",
    "Espalhe a geleia de laranja sobre toda a superfície do bolo.",
    "Disponha cuidadosamente as fatias de laranja confitada sobre a cobertura.",
    "Finalize pincelando um pouco da calda da laranja confitada sobre as fatias para dar brilho.",
  ];

  return (
    <>
      <TituloCentro Titulo="Modo de Preparo:" />

      <TituloEsquerda Titulo="Massa:" />
      <ModoPreparo Texto={Massa} />

      <TituloDireita Titulo="Calda:" />
      <ModoPreparo Texto={Calda} />

      <TituloEsquerda Titulo="Geleia:" />
      <ModoPreparo Texto={Geleia} />

      <TituloDireita Titulo="Confic:" />
      <ModoPreparo Texto={Confic} />

      <TituloCentro Titulo="Finalização:" />
      <ModoPreparo Texto={Finalizar} />

      <Img_Receita nome="Bolo de Laranja" caminho="/receita/bolo/Laranja.png" />
    </>
  );
}
