const botoesTipo = document.querySelectorAll("[data-filtro-tipo]");
const botoesLinha = document.querySelectorAll("[data-filtro-linha]");
const cards = document.querySelectorAll(".cardProduto");
const contador = document.getElementById("contadorProdutos");
const carrinhoQtd = document.getElementById("carrinhoQtd");

let tipoAtual = "todos";
let linhaAtual = "todas";

function pegarCarrinho() {
  const dados = localStorage.getItem("carrinho");
  if (dados) {
    return JSON.parse(dados);
  }
  return [];
}

function salvarCarrinho(itens) {
  localStorage.setItem("carrinho", JSON.stringify(itens));
}

function atualizarContador() {
  const itens = pegarCarrinho();
  let total = 0;

  for (let i = 0; i < itens.length; i++) {
    total = total + itens[i].quantidade;
  }

  carrinhoQtd.textContent = total;
  carrinhoQtd.hidden = total === 0;
}

function adicionarItem(card) {
  const nome = card.querySelector("h3").textContent;
  const precoTexto = card.querySelector(".preco").textContent;
  const preco = Number(precoTexto.replace("R$", "").replace(",", ".").trim());
  const imagem = card.querySelector("img").getAttribute("src");

  const itens = pegarCarrinho();
  let achou = false;

  for (let i = 0; i < itens.length; i++) {
    if (itens[i].nome === nome) {
      itens[i].quantidade = itens[i].quantidade + 1;
      achou = true;
    }
  }

  if (achou === false) {
    itens.push({ nome: nome, preco: preco, imagem: imagem, quantidade: 1 });
  }

  salvarCarrinho(itens);
  atualizarContador();
}

function aplicarFiltros() {
  let visiveis = 0;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const okTipo = tipoAtual === "todos" || card.dataset.tipo === tipoAtual;
    const okLinha = linhaAtual === "todas" || card.dataset.linha === linhaAtual;

    if (okTipo && okLinha) {
      card.hidden = false;
      visiveis = visiveis + 1;
    } else {
      card.hidden = true;
    }
  }

  if (visiveis === 0) {
    contador.textContent = "Nenhum produto encontrado.";
  } else if (visiveis === 1) {
    contador.textContent = "1 produto";
  } else {
    contador.textContent = visiveis + " produtos";
  }
}

for (let i = 0; i < botoesTipo.length; i++) {
  botoesTipo[i].addEventListener("click", function () {
    tipoAtual = this.dataset.filtroTipo;

    for (let j = 0; j < botoesTipo.length; j++) {
      botoesTipo[j].classList.remove("is-active");
      botoesTipo[j].setAttribute("aria-pressed", "false");
    }

    this.classList.add("is-active");
    this.setAttribute("aria-pressed", "true");
    aplicarFiltros();
  });
}

for (let i = 0; i < botoesLinha.length; i++) {
  botoesLinha[i].addEventListener("click", function () {
    linhaAtual = this.dataset.filtroLinha;

    for (let j = 0; j < botoesLinha.length; j++) {
      botoesLinha[j].classList.remove("is-active");
      botoesLinha[j].setAttribute("aria-pressed", "false");
    }

    this.classList.add("is-active");
    this.setAttribute("aria-pressed", "true");
    aplicarFiltros();
  });
}

for (let i = 0; i < cards.length; i++) {
  const card = cards[i];
  const btnAdicionar = card.querySelector(".btnAdicionar");
  const btnComprar = card.querySelector(".btnComprar");

  btnAdicionar.addEventListener("click", function () {
    adicionarItem(card);
  });

  btnComprar.addEventListener("click", function () {
    adicionarItem(card);
    window.location.href = "./carrinho.html";
  });
}

aplicarFiltros();
atualizarContador();