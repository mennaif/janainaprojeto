// Noções de Orientação a Objetos (Classes simples)
class Servico {
  constructor(id, nome, tipo, preco, foto) {
    this.id = id;
    this.nome = nome;
    this.tipo = tipo;
    this.preco = preco;
    this.foto = foto;
  }
}

class Agendamento {
  constructor(id, cliente, servico, data, hora) {
    this.id = id;
    this.cliente = cliente;
    this.servico = servico;
    this.data = data;
    this.hora = hora;
  }
}

// Lista fixa com os trabalhos do cabeleireiro (coloque as imagens na pasta img/)
const listaServicos = [
  new Servico(1, "Penteados ", "Penteados", "R$ 150,00", "img/corte1.jpg"),
  new Servico(2, "Luzes e Pintura", "Coloração", "R$ 150,00", "img/corte2.jpg"),
  new Servico(3, "Corte e Barba", "Barba", "R$ 65,00", "img/corte3.jpg")
];

let proximoId = 1;

function App() {
  // Variáveis de estado do React (guardam os valores da tela)
  const [filtro, setFiltro] = React.useState("Todos");
  const [nomeCliente, setNomeCliente] = React.useState("");
  const [servicoEscolhido, setServicoEscolhido] = React.useState("Penteados");
  const [dataEscolhida, setDataEscolhida] = React.useState("");
  const [horaEscolhida, setHoraEscolhida] = React.useState("09:00");
  const [listaMarcados, setListaMarcados] = React.useState([]);
  const [mensagem, setMensagem] = React.useState("");
  const [corMensagem, setCorMensagem] = React.useState("green");

  // Filtra os serviços usando um laço "for" simples
  const servicosFiltrados = [];
  for (let i = 0; i < listaServicos.length; i++) {
    if (filtro === "Todos" || listaServicos[i].tipo === filtro) {
      servicosFiltrados.push(listaServicos[i]);
    }
  }

  // Função chamada ao enviar o formulário (Formspree)
  function marcarHorario(evento) {
    evento.preventDefault(); // Evita que a página recarregue

    // 1. Verifica se está vazio
    if (nomeCliente === "" || dataEscolhida === "") {
      setMensagem("Preencha seu nome e a data!");
      setCorMensagem("red");
      return;
    }

    // 2. Verifica com "for" se já existe alguém nesse dia e hora
    for (let i = 0; i < listaMarcados.length; i++) {
      if (listaMarcados[i].data === dataEscolhida && listaMarcados[i].hora === horaEscolhida) {
        setMensagem("Esse horário já está ocupado!");
        setCorMensagem("red");
        return;
      }
    }

    // 3. Cria o objeto do agendamento
    const novo = new Agendamento(proximoId, nomeCliente, servicoEscolhido, dataEscolhida, horaEscolhida);
    proximoId = proximoId + 1;

    // 4. Monta o objeto e transforma em JSON para enviar ao Formspree
    const dadosParaEnviar = {
      cliente: nomeCliente,
      servico: servicoEscolhido,
      data: dataEscolhida,
      horario: horaEscolhida
    };

    setMensagem("Enviando agendamento...");
    setCorMensagem("blue");

    fetch("https://formspree.io/f/xbgobwrj", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(dadosParaEnviar)
    })
    .then(function(resposta) {
      if (resposta.ok) {
        // Se o Formspree recebeu o e-mail, salva na lista da tela
        setListaMarcados([...listaMarcados, novo]);
        setNomeCliente("");
        setMensagem("Horário marcado! Alerta enviado para seu e-mail.");
        setCorMensagem("green");
      } else {
        setMensagem("Erro ao enviar. Confira se colocou o link certo do Formspree.");
        setCorMensagem("red");
      }
    })
    .catch(function() {
      setMensagem("Sem conexão com a internet para enviar o e-mail.");
      setCorMensagem("red");
    });
  }

  // Função chamada ao clicar no botão extra do WhatsApp
  function enviarWhatsApp() {
    if (nomeCliente === "" || dataEscolhida === "") {
      setMensagem("Preencha seu nome e a data antes de enviar pelo WhatsApp!");
      setCorMensagem("red");
      return;
    }

    const telefone = "5532988713171"; // Coloque aqui: 55 + DDD + Número da Janaina
    const texto =
      "Olá Janaina! Gostaria de agendar um horário:\n" +
      "Nome: " + nomeCliente + "\n" +
      "Serviço: " + servicoEscolhido + "\n" +
      "Data: " + dataEscolhida + "\n" +
      "Horário: " + horaEscolhida;

    const link = "https://wa.me/" + telefone + "?text=" + encodeURIComponent(texto);
    window.open(link, "_blank");

    setMensagem("Abrindo WhatsApp com os dados preenchidos...");
    setCorMensagem("green");
  }

  // Função para remover um item da lista
  function removerHorario(idParaRemover) {
    const novaLista = [];
    for (let i = 0; i < listaMarcados.length; i++) {
      if (listaMarcados[i].id !== idParaRemover) {
        novaLista.push(listaMarcados[i]);
      }
    }
    setListaMarcados(novaLista);
  }

  return (
    <div>
      {/* Cabeçalho */}
      <header className="topo">
        <h2>Janaina Hair design</h2>
        <nav>
          <a href="#sobre">Sobre</a>
          <a href="#trabalhos">Trabalhos</a>
          <a href="#agendar">Agendar</a>
        </nav>
      </header>

      {/* Sobre o Profissional */}
      <section id="sobre" className="caixa perfil">
        <img src="img/profissional.jpg" alt="Foto da Janaina" className="foto-perfil" />
        <div>
          <h1>Janaina Renk - Cabeleireira</h1>
          <p>Trabalho com cortes femininos, masculinos, penteados para casamento e cuidados capilares em geral a 20 anos.</p>
          <a href="#agendar"><button className="botao">Marcar Horário</button></a>
        </div>
      </section>

      {/* Portfólio de Fotos */}
      <section id="trabalhos" className="caixa">
        <h2>Meus Trabalhos</h2>

        {/* Botões de filtro (Eventos onClick) */}
        <div>
          <button className="botao" onClick={function() { setFiltro("Todos"); }}>Todos</button>
          <button className="botao" onClick={function() { setFiltro("Penteados"); }}>Penteados</button>
          <button className="botao" onClick={function() { setFiltro("Coloração"); }}>Coloração</button>
          <button className="botao" onClick={function() { setFiltro("Barba"); }}>Barba</button>
        </div>

        {/* Grade com as fotos */}
        <div className="grade-fotos">
          {servicosFiltrados.map(function(item) {
            return (
              <div key={item.id} className="card">
                <span className="etiqueta-preco">{item.preco}</span>
                <img src={item.foto} alt={item.nome} />
                <h3>{item.nome}</h3>
                <p>Categoria: {item.tipo}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Formulário de Agendamento */}
      <section id="agendar" className="caixa">
        <h2>Marcar Atendimento</h2>

        {/* Mensagem que muda de cor dinamicamente via style */}
        <p style={{ color: corMensagem, fontWeight: "bold" }}>{mensagem}</p>

        <form onSubmit={marcarHorario}>
          <div className="campo">
            <label>Seu Nome:</label>
            <input
              type="text"
              value={nomeCliente}
              onChange={function(e) { setNomeCliente(e.target.value); }}
            />
          </div>

          <div className="campo">
            <label>Escolha o Serviço:</label>
            <select
              value={servicoEscolhido}
              onChange={function(e) { setServicoEscolhido(e.target.value); }}
            >
              <option value="Penteados">Penteados</option>
              <option value="Luzes e Pintura">Luzes e Pintura</option>
              <option value="Corte e Barba">Corte e Barba</option>
            </select>
          </div>

          <div className="campo">
            <label>Data:</label>
            <input
              type="date"
              value={dataEscolhida}
              onChange={function(e) { setDataEscolhida(e.target.value); }}
            />
          </div>

          <div className="campo">
            <label>Horário:</label>
            <select
              value={horaEscolhida}
              onChange={function(e) { setHoraEscolhida(e.target.value); }}
            >
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="14:00">14:00</option>
              <option value="16:00">16:00</option>
            </select>
          </div>

          <button type="submit" className="botao">Confirmar Agendamento</button>

          {/* Botão extra do WhatsApp (type="button" evita enviar o Formspree junto) */}
          <button
            type="button"
            className="botao"
            style={{ backgroundColor: "#25D366" }}
            onClick={enviarWhatsApp}
          >
            Enviar por WhatsApp
          </button>
        </form>

        <hr />

        <h3>Horários Marcados</h3>
        {listaMarcados.map(function(ag) {
          return (
            <div key={ag.id} className="item-lista">
              <span>
                <strong>{ag.cliente}</strong> - {ag.servico} ({ag.data} às {ag.hora})
              </span>
              <button className="botao" onClick={function() { removerHorario(ag.id); }}>
                Cancelar
              </button>
            </div>
          );
        })}
      </section>

      <footer className="rodape">
        <p>Trabalho da Faculdade - 2026</p>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);