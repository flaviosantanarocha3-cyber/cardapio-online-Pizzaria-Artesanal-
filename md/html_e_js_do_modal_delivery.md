# Modal Delivery — HTML e JavaScript Atuais

## 1. Estrutura HTML (`#modal-delivery`)

```html
<div id="modal-delivery" class="modal-overlay" aria-hidden="true">
  <div
    class="modal-conteudo"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-titulo"
  >
    <div class="modal-cabecalho">
      <h2 id="modal-titulo">Finalizar Pedido</h2>
      <button
        type="button"
        id="fechar-modal"
        class="modal-fechar"
        aria-label="Fechar"
      >
        &times;
      </button>
    </div>

    <form id="form-delivery" class="modal-form">
      <div class="campo-grupo">
        <label for="pedido-item">Item selecionado</label>
        <input
          type="text"
          id="pedido-item"
          name="item"
          required
          placeholder="Ex: Pizza Calabresa G"
        />
      </div>

      <div class="campo-linha">
        <div class="campo-grupo">
          <label for="pedido-qtd">Quantidade</label>
          <input
            type="number"
            id="pedido-qtd"
            name="quantidade"
            value="1"
            min="1"
            required
          />
        </div>

        <div class="campo-grupo">
          <label for="pedido-pagamento">Forma de pagamento</label>
          <select id="pedido-pagamento" name="pagamento" required>
            <option value="Pix">Pix</option>
            <option value="Cartão na entrega">Cartão na entrega</option>
            <option value="Dinheiro">Dinheiro</option>
          </select>
        </div>
      </div>

      <div class="campo-grupo">
        <label for="pedido-nome">Seu nome</label>
        <input
          type="text"
          id="pedido-nome"
          name="nome"
          required
          placeholder="Digite seu nome"
        />
      </div>

      <div class="campo-grupo">
        <label for="pedido-endereco">Endereço completo</label>
        <input
          type="text"
          id="pedido-endereco"
          name="endereco"
          required
          placeholder="Rua, número, bairro e complemento"
        />
      </div>

      <div class="campo-grupo">
        <label for="pedido-obs">Observações (opcional)</label>
        <textarea
          id="pedido-obs"
          name="observacoes"
          rows="2"
          placeholder="Ex: Sem cebola, troco para R$ 100..."
        ></textarea>
      </div>

      <button type="submit" class="modal-btn-enviar">
        Enviar Pedido no WhatsApp
      </button>
    </form>
  </div>
</div>
```

---

## 2. JavaScript Atual do Modal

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