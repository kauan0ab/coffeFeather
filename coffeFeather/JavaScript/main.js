const carrinhoQtd = document.getElementById("carrinhoQtd");

if (carrinhoQtd) {
  const itens = JSON.parse(localStorage.getItem("carrinho") || "[]");
  let total = 0;

  for (let i = 0; i < itens.length; i++) {
    total = total + itens[i].quantidade;
  }

  carrinhoQtd.textContent = total;
  carrinhoQtd.hidden = total === 0;
}

document.querySelectorAll(".menu a").forEach(function (link) {
  link.addEventListener("click", function () {
    const toggle = document.getElementById("menuToggle");
    if (toggle) toggle.checked = false;
  });
});