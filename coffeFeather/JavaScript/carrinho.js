const carrinhoQtd = document.getElementById("carrinhoQtd");
const conteudo = document.getElementById("carrinhoConteudo");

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

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function renderizar() {
  const itens = pegarCarrinho();

  if (itens.length === 0) {
    conteudo.innerHTML =
      '<div class="carrinhoVazio">' +
        "<p>Seu carrinho está vazio.</p>" +
        '<a href="./cardapio.html" class="btnCarrinho btnCarrinhoPrimario">Ver cardápio</a>' +
      "</div>";
    return;
  }

  let listaHTML = '<div class="carrinhoLista">';
  let total = 0;

  for (let i = 0; i < itens.length; i++) {
    const item = itens[i];
    total = total + item.preco * item.quantidade;

    listaHTML +=
      '<article class="carrinhoItem">' +
        '<img class="carrinhoItemImagem" src="' + item.imagem + '" alt="' + item.nome + '">' +
        '<div class="carrinhoItemInfo">' +
          "<h3>" + item.nome + "</h3>" +
          '<p class="carrinhoItemPrecoUnit">' + formatarPreco(item.preco) + " cada</p>" +
        "</div>" +
        '<div class="carrinhoItemControles">' +
          '<button type="button" class="carrinhoBtnQtd" data-acao="menos" data-indice="' + i + '">−</button>' +
          '<span class="carrinhoItemQtd">' + item.quantidade + "</span>" +
          '<button type="button" class="carrinhoBtnQtd" data-acao="mais" data-indice="' + i + '">+</button>' +
        "</div>" +
        '<div class="carrinhoItemTotal">' + formatarPreco(item.preco * item.quantidade) + "</div>" +
        '<button type="button" class="carrinhoBtnRemover" data-acao="remover" data-indice="' + i + '">Remover</button>' +
      "</article>";
  }

  listaHTML += "</div>";

  listaHTML +=
    '<div class="carrinhoResumo">' +
      '<div class="carrinhoTotal"><span>Total</span><span>' + formatarPreco(total) + "</span></div>" +
      '<div class="carrinhoAcoes">' +
        '<a href="./cardapio.html" class="btnCarrinho btnCarrinhoSecundario">Continuar comprando</a>' +
        '<button type="button" class="btnCarrinho btnCarrinhoPrimario" id="finalizar">Finalizar pedido</button>' +
      "</div>" +
    "</div>";

  conteudo.innerHTML = listaHTML;

  const botoes = conteudo.querySelectorAll("[data-acao]");

  for (let i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", function () {
      const indice = Number(this.dataset.indice);
      const acao = this.dataset.acao;
      const itensAtuais = pegarCarrinho();

      if (acao === "mais") {
        itensAtuais[indice].quantidade = itensAtuais[indice].quantidade + 1;
      } else if (acao === "menos") {
        itensAtuais[indice].quantidade = itensAtuais[indice].quantidade - 1;
        if (itensAtuais[indice].quantidade <= 0) {
          itensAtuais.splice(indice, 1);
        }
      } else if (acao === "remover") {
        itensAtuais.splice(indice, 1);
      }

      salvarCarrinho(itensAtuais);
      atualizarContador();
      renderizar();
    });
  }

  document.getElementById("finalizar").addEventListener("click", function () {
    alert("Pedido finalizado! Entraremos em contato em breve.");
    salvarCarrinho([]);
    atualizarContador();
    renderizar();
  });
}

atualizarContador();
renderizar();