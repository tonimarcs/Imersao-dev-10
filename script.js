const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("#campo-busca");
let dados = [];

async function carregarDados() {
    const resposta = await fetch("data.json");
    dados = await resposta.json();
}

function iniciarBusca() {
    const termoBuscado = campoBusca.value.toLowerCase();

    // Se o campo de busca estiver vazio, limpa a tela.
    if (!termoBuscado) {
        renderizarCards([]);
        return;
    }

    // Filtra os dados com base no nome ou na descrição
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBuscado) ||
        dado.utilizacao.toLowerCase().includes(termoBuscado) ||
        dado.mecanismo_acao.toLowerCase().includes(termoBuscado)
    );

    if (resultados.length === 0) {
        cardContainer.innerHTML = `<p class="mensagem-nao-encontrado">Nenhum medicamento encontrado para "${campoBusca.value}".</p>`;
        return;
    }

    renderizarCards(resultados);
}

function renderizarCards(items){
    // Limpa os cards existentes antes de renderizar os novos
    cardContainer.innerHTML = "";

    if (items.length === 0) {
        return; // Se não houver itens (e nenhuma busca ativa), apenas limpa a tela.
    }

    for (let item of items) {
        let article = document.createElement("article");
        article.innerHTML = `
            <h2>${item.nome.charAt(0).toUpperCase() + item.nome.slice(1)}</h2>
            <p><strong>Utilização:</strong> ${item.utilizacao}</p>
            <p><strong>Mecanismo de Ação:</strong> ${item.mecanismo_acao}</p>
            <p><strong>Efeitos Colaterais:</strong> ${item.efeitos}</p>
            <a href=${item.bula} target="_blank">Ver Bula</a>
        `
        cardContainer.appendChild(article);
    
    }
}

// Carrega os dados assim que o script é executado
carregarDados();