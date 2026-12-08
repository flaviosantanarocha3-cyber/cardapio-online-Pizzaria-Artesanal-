# JavaScript do Modal Delivery

```javascript
const TELEFONE_LOJA = "5511999999999"; // Substitua pelo número do WhatsApp da loja

const modal = document.getElementById("modal-delivery");
const btnFechar = document.getElementById("fechar-modal");
const formDelivery = document.getElementById("form-delivery");
const inputItem = document.getElementById("pedido-item");
const botoesPedir = document.querySelectorAll(".btn-pedir");

// Abre o modal já preenchido se o botão tiver data-item
botoesPedir.forEach((botao) => {
  botao.addEventListener("click", () => {
    const nomeItem = botao.dataset.item || "";
    const precoItem = botao.dataset.preco ? ` (R$ ${botao.dataset.preco})` : "";
    inputItem.value = nomeItem + precoItem;

    modal.classList.add("ativo");
    modal.setAttribute("aria-hidden", "false");
  });
});

// Fecha o modal no botão X ou clicando fora da caixa
function fecharModal() {
  modal.classList.remove("ativo");
  modal.setAttribute("aria-hidden", "true");
}

btnFechar.addEventListener("click", fecharModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) fecharModal();
});

// Monta a mensagem e abre o WhatsApp
formDelivery.addEventListener("submit", (e) => {
  e.preventDefault();

  const item = inputItem.value.trim();
  const qtd = document.getElementById("pedido-qtd").value;
  const pagamento = document.getElementById("pedido-pagamento").value;
  const nome = document.getElementById("pedido-nome").value.trim();
  const endereco = document.getElementById("pedido-endereco").value.trim();
  const obs = document.getElementById("pedido-obs").value.trim();

  let mensagem = `*NOVO PEDIDO - DELIVERY*\n\n`;
  mensagem += `*Item:* ${qtd}x ${item}\n`;
  mensagem += `*Cliente:* ${nome}\n`;
  mensagem += `*Endereço:* ${endereco}\n`;
  mensagem += `*Pagamento:* ${pagamento}\n`;
  if (obs) mensagem += `*Observações:* ${obs}\n`;

  const urlWhatsApp = `https://wa.me/${TELEFONE_LOJA}?text=${encodeURIComponent(mensagem)}`;
  window.open(urlWhatsApp, "_blank");

  formDelivery.reset();
  fecharModal();
});
```