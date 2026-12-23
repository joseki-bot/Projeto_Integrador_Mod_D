
import { CirclePlus } from "lucide-react";
import { style } from "./style";

// Importação de cada funcionalidade
import { useNomeReceita } from "../hooks/useNomeReceita";
import { usePartesReceita } from "../hooks/usePartesReceita";
import { usePlataforma } from "../hooks/usePlataforma";
import { useNomeChef } from "../hooks/useNomeChef";
import { useDataReceita } from "../hooks/useDataReceita";
import { useObservacao } from "../hooks/useObservacao";

export function Cadastrar() {

//===================================================================
  const {
    nomeReceita,
    setNomeReceita,
  } = useNomeReceita();

  const {
    partes,
    adicionarParte,
    atualizarParte,
    quantidadeIngredientes,
  } = usePartesReceita();

  const {
    opcoesPlataforma,
    plataformaSelecionada,
    setPlataformaSelecionada,
    outraPlataforma,
    setOutraPlataforma,
  } = usePlataforma();

const {
  nomeChef,
  setNomeChef,
} = useNomeChef();

const {
  data,
  setData,
} = useDataReceita();

const {
  Obs,
  setObs,
} = useObservacao();
//===================================================================

  return (
    <div className={`${style.caixa} ${style.caixa_Resp}`}>

      <div className={`${style.destaque} ${style.destaque_Resp}`}>

        <input
          className={`${style.nome_r} ${style.nome_r_Resp}`}
          type="text"
          id="nome_receita"
          placeholder="Digite o nome da receita"
          value={nomeReceita}
          onChange={(evento) => setNomeReceita(evento.target.value)}
        />

        <div className={`${style.zona_receita} ${style.zona_receita_Resp}`}>

          {partes.map((parte, indice) => (
            <div 
              key={parte.id}
              className={`${style.item_parte} ${style.item_parte_Resp}`}
            >

              <input
                className={`${style.parte} ${style.parte_Resp}`}
                type="text"
                placeholder={`Nome da parte ${indice + 1}`}
                value={parte.nome}
                onChange={(evento) =>
                  atualizarParte(parte.id, "nome", evento.target.value)
                }
              />

              <textarea
                className={`${style.ingredientes} ${style.ingredientes_Resp}`}
                rows={4}
                placeholder="Digite os ingredientes dessa parte"
                value={parte.ingredientes}
                onChange={(evento) =>
                  atualizarParte(
                    parte.id,
                    "ingredientes",
                    evento.target.value
                  )
                }
              />
              
              {parte.ingredientes.includes(",") && (
                <p className={style.aviso_ingredientes}>
                  Separe os ingredientes: digite um por linha, sem usar vírgulas.
                </p>
              )}

              {/* Fecha a div de cada parte */}
            </div> 
          ))}

          <div className={`${style.botao} ${style.botao_Resp}`}>
            <button
              type="button"
              onClick={adicionarParte}
              aria-label="Adicionar parte da receita"
            >
              <CirclePlus className= {`${style.b} ${style.b_Resp}`} />
            </button>
          </div> {/* Fecha a div do botão */}

        </div> {/* Fecha a div zona_receita */}


        <div className={`${style.plataforma} ${style.plataforma_Resp}`}>
          <select
            className={style.plataforma}
            id="plataforma"
            value={plataformaSelecionada}
            onChange={(evento) =>
              setPlataformaSelecionada(evento.target.value)
            }
          >
            <option value="" disabled>
              Selecione uma plataforma
            </option>

            {opcoesPlataforma.map((opcao) => (
              <option
                className={`${style.opcao_plataforma} ${style.opcao_plataforma_Resp}`}
                key={opcao}
                value={opcao}
              >
                {opcao}
              </option>
            ))}
          </select>

          {plataformaSelecionada === "Outros" && (
            <input
              type="text"
              placeholder="Digite o nome da plataforma"
              value={outraPlataforma}
              onChange={(evento) => setOutraPlataforma(evento.target.value)}
            />
          )}
        </div> {/* Fecha a div da plataforma */}


        <div className={`${style.outros} ${style.outros_Resp}`}>
            
            <div className={`${style.AA} ${style.AA_Resp}`}>
              <input
                className={`${style.nome_chef} ${style.nome_chef_Resp}`}
                type="text"
                id="nome_chef"
                placeholder="Nome do Chef"
                value={nomeChef}
                onChange={(evento) => setNomeChef(evento.target.value)}
              />
            </div> {/* Fecha a div AA */}

            <div className={`${style.AA} ${style.AA_Resp}`}>
              <input 
                className={`${style.data} ${style.data_Resp}`}
                type="date"
                placeholder="Digite a data da criação da receita"
                value={data}
                onChange={(evento) => setData(evento.target.value)}
              />
            </div> {/* Fecha a div AA */}

        </div> {/* Fecha a div do outros */}


        <div className={`${style.obs} ${style.obs_Resp}`}>
          <input
            className={`${style.obser} ${style.obser_Resp}`}
            type="text"
            id="Obs"
            placeholder="Observação"
            value={Obs}
            onChange={(evento) => setObs(evento.target.value)}
          />
        </div> {/* Fecha a div obs */}

      </div> {/* Fecha a div destaque */}

    </div> /* Fecha a div caixa */
  );
}
