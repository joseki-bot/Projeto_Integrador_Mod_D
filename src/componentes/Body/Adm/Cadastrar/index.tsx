
import { CirclePlus } from "lucide-react";
import { style } from "./style";
import { useCadastroReceita } from "./hooks/useCadastroReceitas";

export function Cadastrar() {
  const {
    nomeReceita,
    setNomeReceita,
    partes,
    adicionarParte,
    atualizarParte,
    opcoesPlataforma,
    plataformaSelecionada,
    setPlataformaSelecionada,
    outraPlataforma,
    setOutraPlataforma,
  } = useCadastroReceita();

  return (
    <div className={`${style.caixa} ${style.caixa_Resp}`}>
      {/* Área de destaque do formulário */}
      <div className={`${style.destaque} ${style.destaque_Resp}`}>

        {/* Nome da receita */}
        <input
          className={`${style.nome_r} ${style.nome_r_Resp}`}
          type="text"
          id="nome_receita"
          placeholder="Digite o nome da receita"
          value={nomeReceita}
          onChange={(evento) => setNomeReceita(evento.target.value)}
        />

        {/* Plataforma onde a receita foi encontrada */}
        <div className={`${style.outros} ${style.outros_Resp}`}>
          <label htmlFor="plataforma">Plataforma</label>

          <select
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
              <option key={opcao} value={opcao}>
                {opcao}
              </option>
            ))}
          </select>

          {/* Campo de texto exibido quando selecionar "Outros" */}
          {plataformaSelecionada === "Outros" && (
            <input
              type="text"
              placeholder="Digite o nome da plataforma"
              value={outraPlataforma}
              onChange={(evento) => setOutraPlataforma(evento.target.value)}
            />
          )}

        </div> {/* Fecha a div outros */}

        {/* Área das partes e ingredientes da receita */}
        <div className={`${style.zona_receita} ${style.zona_receita_Resp}`}>

          {partes.map((parte, indice) => (
            <div key={parte.id}>

              {/* Nome da parte */}
              <input
                className={`${style.parte} ${style.parte_Resp}`}
                type="text"
                placeholder={`Nome da parte ${indice + 1}`}
                value={parte.nome}
                onChange={(evento) =>
                  atualizarParte(parte.id, "nome", evento.target.value)
                }
              />

              {/* Ingredientes da parte */}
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

            </div> // Fecha a div de cada parte
          ))}

          {/* Botão para adicionar outra parte */}
          <div className={`${style.botao} ${style.botao_Resp}`}>
            <button
              type="button"
              onClick={adicionarParte}
              aria-label="Adicionar parte da receita"
            >
              <CirclePlus />
            </button>

          </div> {/* Fecha a div botao */}

        </div> {/* Fecha a div zona_receita */}

      </div> {/* Fecha a div destaque */}

    </div> // Fecha a div caixa
  );
}
