
// Elementos da página
const listaProdutos = document.getElementById("lista-produtos");
const carrinho = document.getElementById("carrinho");
const overlay = document.getElementById("overlay");
const itensCarrinho = document.getElementById("itens-carrinho");
const contadorCarrinho = document.getElementById("contador-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");

// Formata valores em reais
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Cria os cards dos produtos
function criarCards() {
    listaProdutos.innerHTML = "";

    window.products.forEach(produto => {
        const card = document.createElement("div");

        card.className = "card-produto";

        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">

            <div class="info-produto">
                <h3>${produto.nome}</h3>

                <p class="descricao">${produto.descricao}</p>

                <p class="preco">${formatarPreco(produto.preco)}</p>

                <button class="btn-adicionar" data-id="${produto.id}">
                    Adicionar ao carrinho
                </button>
            </div>
        `;

        listaProdutos.appendChild(card);
    });
}

// Atualiza as informações do carrinho
function atualizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (window.Cart.itens.length === 0) {
        itensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    window.Cart.itens.forEach(item => {
        const elemento = document.createElement("div");

        elemento.className = "item-carrinho";

        elemento.innerHTML = `
            <div class="item-info">
                <h4>${item.nome}</h4>
                <p>${formatarPreco(item.preco * item.quantidade)}</p>
            </div>

            <div class="quantidade">
                <button data-acao="diminuir" data-id="${item.id}">-</button>

                <span>${item.quantidade}</span>

                <button data-acao="aumentar" data-id="${item.id}">+</button>
            </div>

            <button class="btn-remover" data-acao="remover" data-id="${item.id}">
                🗑
            </button>
        `;

        itensCarrinho.appendChild(elemento);
    });

    contadorCarrinho.textContent = window.Cart.quantidadeTotal();

    totalCarrinho.textContent = formatarPreco(
        window.Cart.calcularTotal()
    );
}

// Abre o carrinho
function abrirCarrinho() {
    carrinho.classList.add("aberto");
    overlay.classList.add("ativo");
}

// Fecha o carrinho
function fecharCarrinho() {
    carrinho.classList.remove("aberto");
    overlay.classList.remove("ativo");
}

// Adicionar produtos
listaProdutos.addEventListener("click", function(event) {
    const botao = event.target.closest(".btn-adicionar");

    if (!botao) return;

    const produtoId = Number(botao.dataset.id);

    window.Cart.adicionar(produtoId);

    atualizarCarrinho();
});

// Alterar ou remover produtos
itensCarrinho.addEventListener("click", function(event) {
    const botao = event.target.closest("button");

    if (!botao) return;

    const produtoId = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "aumentar") {
        window.Cart.alterarQuantidade(produtoId, 1);
    }

    if (acao === "diminuir") {
        window.Cart.alterarQuantidade(produtoId, -1);
    }

    if (acao === "remover") {
        window.Cart.remover(produtoId);
    }

    atualizarCarrinho();
});

// Eventos de abertura e fechamento
document.getElementById("btn-carrinho").addEventListener("click", abrirCarrinho);

document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);

overlay.addEventListener("click", fecharCarrinho);

// Finalizar pedido
document.getElementById("finalizar-pedido").addEventListener("click", function() {

    // Verifica se o carrinho está vazio
    if (window.Cart.itens.length === 0) {
        alert("Adicione algum produto ao carrinho!");
        return;
    }

    // Esvazia o carrinho
    window.Cart.itens = [];

    // Atualiza o LocalStorage
    window.Cart.salvar();

    // Atualiza as informações na tela
    atualizarCarrinho();

    // Fecha o carrinho
    fecharCarrinho();

    // Exibe mensagem de confirmação
    alert("Seu pedido está a caminho!");
});

// Inicialização da página
window.Cart.carregar();
criarCards();
atualizarCarrinho();
