# 🍕 Pizzaria Artesanal — Cardápio Online e Delivery

![alt text](image.png)

Aplicação web front-end para cardápio digital, carrinho de compras e pedidos de pizzaria artesanal (**Pizzaria Artesanal**), desenvolvida com **HTML5**, **CSS3**, **JavaScript**, **jQuery**, **Swiper.js**, **ScrollReveal** e **Toastify JS**.

---

## 📋 Sobre o Projeto

O **Pizzaria Artesanal** apresenta um cardápio interativo de pizzas tradicionais e especiais, seção de bebidas, estrutura para reservas e página dedicada de carrinho (`carrinho.html`) com campos para cálculo/preenchimento de endereço via CEP e finalização de pedido.

### Principais seções e recursos

- **Cabeçalho e navegação (`index.html` e `carrinho.html`):** identificação da marca (**Pizzaria Artesanal**), menu de navegação (`Home`, `Menu`, `Bebidas`, `Reservas`), menu mobile responsivo, atalho para o carrinho e botão para retornar às compras (`Continuar comprando`).
- **Seção Hero (`#inicio`):** horário de funcionamento (`terça a domingo, das 18h às 23h`), título principal, apresentação das massas artesanais e botões de acesso rápido ao cardápio (`#food-menu`) e às reservas (`#reservations`).
- **Carrossel de pizzas (`.menu-swiper`):** cards com imagem, nome, descrição detalhada, preço e botão para adicionar ao carrinho (`data-name` e `data-price`), incluindo Margherita, Calabresa, Portuguesa, Quatro Queijos, Frango com Catupiry, Pepperoni, Napolitana, Muçarela, Bacon com Milho e Toscana.
- **Carrossel de bebidas (`.drinks-swiper`):** seção dedicada a bebidas (`#drinks-menu`), incluindo opções como Coca-Cola 2L com botão para adicionar ao carrinho.
- **Página de carrinho e checkout (`carrinho.html`):** visualização de itens (`#cart-itens`), total (`#cart-total`), campos de endereço (`#cep-input`, `#address`, `#address-number`), aviso de validação (`#address-warn`) e botões para fechar ou finalizar pedido (`#checkout-btn`).
- **Bibliotecas e fontes externas:** **Swiper.js (v11)** para os carrosséis, **Toastify JS** para notificações, **jQuery** e **ScrollReveal** para interações/animações, além das fontes `Playfair Display` e `Poppins` via **Google Fonts**.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — estrutura semântica das páginas `index.html` e `carrinho.html` e marcação dos itens do cardápio e modal de pedido.
- **CSS3** — estilos modulares organizados por responsabilidade (`geral.css`, `header.css`, `hero.css`, `sections.css`, `footer.css`, `responsivo.css`, `pagina-2.css`).
- **JavaScript** — manipulação do DOM, controle do carrinho e integração com dados/scripts (`js/script.js`, `js/dados.js`).
- **Swiper.js** — carrosséis responsivos para pizzas e bebidas.
- **Toastify JS** — notificações visuais na interface.
- **jQuery & ScrollReveal** — suporte a scripts e efeitos visuais na página.

---

## 🗂️ Estrutura de Arquivos e Diretórios

```text
├── README.md
├── carrinho.html
├── imagem-compartilhar.webp
└── index.html
```
