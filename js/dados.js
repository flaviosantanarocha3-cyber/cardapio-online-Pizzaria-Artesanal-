// 1. Estado inicial salvo no navegador
const CHAVE_CARRINHO = "carrinhoPizzaria";
let carrinho = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];

// 2. Elementos presentes nas duas páginas
const botoesAdd = document.querySelectorAll(".add-to-cart-btn");
const contadorCarrinho =
  document.getElementById("cart-count") ||
  document.getElementById("quantidade-Carrinho"); //contador do carrinho (funciona nas duas páginas)

// 3. Elementos do modal do carrinho (index.html e carrinho.html)
const containerModal = document.querySelector(".container-modal"); // fundo do modal
const cartModal = document.getElementById("cart-modal"); // div do carrinho
const cartBtn = document.getElementById("cart-btn"); //botao carrinho

const cartItemContainer = document.getElementById("cart-itens"); //intens do carrinh acesso
const cartTotalEl = document.getElementById("cart-total");
const cepInput = document.getElementById("cep-input");
const addressInput = document.getElementById("address"); // endereco
const addressNumberInput = document.getElementById("address-number");
const addressWarn = document.getElementById("address-warn");
const closeModalBtn = document.getElementById("close-modal-btn"); //fechar carrinho
const checkoutBtn = document.getElementById("checkout-btn"); // finalizar carrinho

// salvar localstorage
function salvarCarrinho() {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function atualizarContador() {
  if (!contadorCarrinho) return;

  const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  contadorCarrinho.textContent = totalItens;
}

// Atualiza o número assim que a página carrega
atualizarContador();

/* ==========================================================================
   4. MODAL DO CARRINHO
   ========================================================================== */

// abre o carrinho
function abrirCarrinho() {
  if (!containerModal) return;

  containerModal.classList.add("aberto");
  renderizarCarrinho();
}

// fecha o carrinho
function fecharCarrinho() {
  if (!containerModal) return;

  containerModal.classList.remove("aberto");
}

// botão do carrinho no header abre o modal (sem seguir o link)
if (cartBtn) {
  cartBtn.addEventListener("click", function (evento) {
    evento.preventDefault();
    abrirCarrinho();
  });
}

// botão fechar
if (closeModalBtn) {
  closeModalBtn.addEventListener("click", fecharCarrinho);
}

// clique fora do caixa também fecha
if (containerModal) {
  containerModal.addEventListener("click", function (evento) {
    if (evento.target === containerModal) {
      fecharCarrinho();
    }
  });
}

/* ==========================================================================
   5. ADICIONAR E RENDERIZAR ITENS
   ========================================================================== */

// formata o preço em reais
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// adiciona um item ao carrinho (se já existe, soma a quantidade)
function adicionarItemCarrinho(nome, preco) {
  const itemExistente = carrinho.find((item) => item.nome === nome);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      nome: nome,
      preco: preco,
      quantidade: 1,
    });
  }

  salvarCarrinho();
  mostrarAlerta(`${nome} adicionado ao carrinho!`, "sucesso");
  atualizarContador();
  renderizarCarrinho();
}

// remove um item do carrinho pelo índice
function removerItemCarrinho(indice) {
  carrinho.splice(indice, 1);

  salvarCarrinho();
  atualizarContador();
  renderizarCarrinho();
}

// desenha os itens dentro do modal
function renderizarCarrinho() {
  if (!cartItemContainer || !cartTotalEl) return;

  cartItemContainer.innerHTML = "";

  if (carrinho.length === 0) {
    cartItemContainer.innerHTML = "<p>Seu carrinho está vazio</p>";
  }

  carrinho.forEach(function (item, indice) {
    const itemCarrinho = document.createElement("div");
    itemCarrinho.classList.add("item-carrinho");

    const itemInfo = document.createElement("span");
    itemInfo.textContent =
      item.quantidade +
      "x " +
      item.nome +
      " — " +
      formatarPreco(item.preco * item.quantidade);

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.classList.add("remover-item");
    botaoRemover.dataset.indice = indice;
    botaoRemover.textContent = "Remover";

    itemCarrinho.appendChild(itemInfo);
    itemCarrinho.appendChild(botaoRemover);
    cartItemContainer.appendChild(itemCarrinho);
  });

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0,
  );
  cartTotalEl.textContent = formatarPreco(total);
}

// botões "adicionar ao carrinho" dos cards
botoesAdd.forEach(function (botao) {
  botao.addEventListener("click", function () {
    adicionarItemCarrinho(botao.dataset.name, parseFloat(botao.dataset.price));
  });
});

if (cartItemContainer) {
  cartItemContainer.addEventListener("click", function (evento) {
    const botaoRemover = evento.target.closest(".remover-item");

    if (botaoRemover) {
      const indice = Number(botaoRemover.dataset.indice);
      removerItemCarrinho(indice);

      Toastify({
        text: "Item removido do carrinho!",
        duration: 3000,
        close: true,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        style: {
          background: "linear-gradient(to right, #991b1b, #d93829)",
          color: "#ffffff",
          borderLeft: "4px solid #fca5a5",
        },
      }).showToast();
    }
  });
}

/* ==========================================================================
   6. BUSCA DE ENDEREÇO PELO CEP (VIA CEP)
   ========================================================================== */
if (cepInput) {
  cepInput.addEventListener("change", function () {
    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
      addressInput.value = "";
      return;
    }

    fetch("https://viacep.com.br/ws/" + cep + "/json/")
      .then((resposta) => resposta.json())
      .then((dadosEndereco) => {
        if (dadosEndereco.erro) {
          addressInput.value = "";
          return;
        }

        addressInput.value =
          dadosEndereco.logradouro +
          ", " +
          dadosEndereco.bairro +
          ", " +
          dadosEndereco.localidade +
          " - " +
          dadosEndereco.uf;
      })
      .catch(() => {
        addressInput.value = "";
      });
  });
}

/* ==========================================================================
   7. FINALIZAR PEDIDO
   ========================================================================== */

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", function () {
    const enderecoCompleto = addressInput && addressInput.value.trim() !== "";
    const numeroCompleto =
      addressNumberInput && addressNumberInput.value.trim() !== "";

    if (carrinho.length === 0) {
      alert("Seu carrinho está vazio");
      return;
    }

    if (!enderecoCompleto || !numeroCompleto) {
      addressWarn.classList.remove("hidden");
      return;
    }
    if (!verificarPizzariaAberta()) {
      Toastify({
        text: "pizzaria está fechada no momento. Funcionamos de terça a domingo, das 18h às 23h.",
        duration: 3000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        position: "center",
        close: true,
        gravity: "top", // `top` or `bottom`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "linear-gradient(to right, #991b1b, #d93829)",
          color: "#ffffff",
          borderLeft: "4px solid #fca5a5",
        },
        onClick: function () {}, // Callback after click
      }).showToast();
      return;
    }

    addressWarn.classList.add("hidden");

    const numeroWhatsapp = "5517999999999"; // troque pelo número do dono

    let mensagem = `
            🧾 *CUPOM DO PEDIDO*
               ━━━━━━━━━━━━━━━━━━

               ITEM              QTD      TOTAL
               ━━━━━━━━━━━━━━━━━━
                                  `;

    carrinho.forEach((item) => {
      mensagem += `${item.nome}
      Qtd: ${item.quantidade}
      Valor: ${formatarPreco(item.preco * item.quantidade)}

                                                              `;
    });

    const total = carrinho.reduce(
      (soma, item) => soma + item.preco * item.quantidade,
      0,
    );
    mensagem += `\n💰 Total: ${formatarPreco(total)}\n\n`;
    mensagem += `📍 Endereço: ${addressInput.value}, Nº ${addressNumberInput.value}`;

    const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");

    carrinho = [];
    salvarCarrinho();
    atualizarContador();
    renderizarCarrinho();
    fecharCarrinho();
  });
}

// 1. Verifica se a pizzaria está aberta (Terça a Domingo, das 18h às 23h)
function verificarPizzariaAberta() {
  const agora = new Date();
  const diaSemana = agora.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
  const horaAtual = agora.getHours();

  const ehDiaDeFuncionamento = diaSemana !== 1; // Fecha apenas na segunda-feira (1)
  const ehHorarioDeFuncionamento = horaAtual >= 18 && horaAtual < 23;

  return ehDiaDeFuncionamento && ehHorarioDeFuncionamento;
}

// 2. Atualiza o visual do badge no Hero
function atualizarStatusHorario() {
  const badgeHorario = document.getElementById("date-span");
  if (!badgeHorario) return;

  const estaAberta = verificarPizzariaAberta();

  if (estaAberta) {
    badgeHorario.classList.remove("horario-fechado");
    badgeHorario.classList.add("horario-aberto");
  } else {
    badgeHorario.classList.remove("horario-aberto");
    badgeHorario.classList.add("horario-fechado");
  }
}

// Executa ao carregar a página
atualizarStatusHorario();

// funcao alerta

function mostrarAlerta(mensagem, tipo = "sucesso") {
  const corFundo =
    tipo === "sucesso"
      ? "linear-gradient(to right, #14532d, #15803d)"
      : "linear-gradient(to right, #991b1b, #d93829)";

  const corBorda = tipo === "sucesso" ? "#86efac" : "#fca5a5";

  Toastify({
    text: mensagem,
    duration: 3000,
    gravity: "top",
    position: "center",
    style: {
      background: corFundo,
      color: "#ffffff",
      borderLeft: `4px solid ${corBorda}`,
    },
  }).showToast();
}
