document.addEventListener("DOMContentLoaded", function () {
    fetch("https://backend-semijoias.onrender.com/produtos")
        .then(function (response) {
            return response.json()
        })
        .then(function (dados) {
            renderizarCatalogo(dados)
        })
        .catch(function (error) {
            console.error(error)
        })
})

function renderizarCatalogo(dados) {
    let catalogo = document.getElementById("catalogo");

    dados.forEach(produto => {
        let card = document.createElement("div");
        card.classList.add("card")

        let img = document.createElement("img");
        img.src = "./semijoias/" + produto.img;
        img.classList.add("img-card")

        let titulo = document.createElement("h3");
        titulo.textContent = produto.nome;

        let botaoComprar = document.createElement("button");
        botaoComprar.textContent = "comprar";
        botaoComprar.classList.add("btn-comprar");
        botaoComprar.addEventListener("click", () => iniciarConversa(value.nome))

        card.append(img);
        card.append(titulo);
        card.append(botaoComprar);

        catalogo.append(card);
    });
}

function iniciarConversa(nomeProduto) {
    const mensagem = `Olá! Tenho interesse no produto: ${nomeProduto}`;
    const url = `https://wa.me/5531996322598?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}