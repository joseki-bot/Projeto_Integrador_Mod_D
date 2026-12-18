import { CirclePlus } from "lucide-react";
import { style } from "./style";
import { useCadastroReceita } from "./useCadastroReceita";

export function Cadastrar() {
  const {
    nomeReceita,
    setNomeReceita,
    partes,
    adicionarParte,
    atualizarParte,
  } = useCadastroReceita();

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

            <div key={parte.id}>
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
                  atualizarParte(parte.id, "ingredientes", evento.target.value)
                }
              />

            </div>

          ))}

          <div className={`${style.botao} ${style.botao_Resp}`}>
            <button
              type="button"
              onClick={adicionarParte}
              aria-label="Adicionar parte da receita"
            >
              <CirclePlus />
            </button>  {/* Fecha a div do botão */}

          </div> {/* Fecha a botao */}

        </div> {/* Fecha a zona_receita */}

        </div> {/* fecha o destaque */}

      {/* Fecha a caixa */}
    </div>
  );
}
