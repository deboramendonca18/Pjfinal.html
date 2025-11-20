let carrinho = [];
let total = 0;

function addCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    total += preco;
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    lista.innerHTML = "";

    carrinho.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = `${item.nome} – R$ ${item.preco.toFixed(2)}`;

        let btn = document.createElement("button");
        btn.textContent = "Remover";
        btn.onclick = () => removerItem(index);

        li.appendChild(btn);
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

function removerItem(i) {
    total -= carrinho[i].preco;
    carrinho.splice(i, 1);
    atualizarCarrinho();
}

document.getElementById("formCheckout").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;

    if (carrinho.length === 0) {
        document.getElementById("confirmacao").textContent =
            "Seu carrinho está vazio! Adicione produtos antes de finalizar.";
        return;
    }

    document.getElementById("confirmacao").textContent =
        `Obrigado, ${nome}! Seu pedido foi recebido com sucesso.`;

    carrinho = [];
    total = 0;
    atualizarCarrinho();

    document.getElementById("formCheckout").reset();
});
