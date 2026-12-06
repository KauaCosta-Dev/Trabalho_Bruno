
// Controle do carrinho de compras

window.Cart = {
    itens: [],

    // Adiciona um produto ao carrinho
    adicionar(produtoId) {
        const produto = window.products.find(p => p.id === produtoId);

        if (!produto) return;

        const item = this.itens.find(i => i.id === produtoId);

        if (item) {
            item.quantidade++;
        } else {
            this.itens.push({
                ...produto,
                quantidade: 1
            });
        }

        this.salvar();
    },

    // Altera a quantidade de um produto
    alterarQuantidade(produtoId, valor) {
        const item = this.itens.find(i => i.id === produtoId);

        if (!item) return;

        item.quantidade += valor;

        if (item.quantidade <= 0) {
            this.remover(produtoId);
        } else {
            this.salvar();
        }
    },

    // Remove um produto do carrinho
    remover(produtoId) {
        this.itens = this.itens.filter(i => i.id !== produtoId);
        this.salvar();
    },

    // Calcula a quantidade total de itens
    quantidadeTotal() {
        return this.itens.reduce(
            (total, item) => total + item.quantidade, 0
        );
    },

    // Calcula o valor total da compra
    calcularTotal() {
        return this.itens.reduce(
            (total, item) => total + item.preco * item.quantidade, 0
        );
    },

    // Salva o carrinho no navegador
    salvar() {
        localStorage.setItem("carrinho", JSON.stringify(this.itens));
    },

    // Recupera o carrinho salvo
    carregar() {
        const dados = localStorage.getItem("carrinho");

        if (dados) {
            this.itens = JSON.parse(dados);
        }
    }
};
