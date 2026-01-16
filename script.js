// ===== "BANCO" EM JSON =====
let produtos = JSON.parse(localStorage.getItem("produtos")) || [
  { id: 1, nome: "TV", estoque: 10 },
  { id: 2, nome: "Notebook", estoque: 5 },
  { id: 3, nome: "Celular", estoque: 8 }
]

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos))
  localStorage.setItem("carrinho", JSON.stringify(carrinho))
}

// ===== RENDER PRODUTOS =====
function renderProdutos() {
  const div = document.getElementById("produtos")
  div.innerHTML = ""

  produtos.forEach(p => {
    div.innerHTML += `
      <div class="box">
        <strong>${p.nome}</strong><br>
        Estoque: ${p.estoque}<br>
        <button onclick="adicionar(${p.id})">Adicionar</button>
      </div>
    `
  })
}

// ===== RENDER CARRINHO =====
function renderCarrinho() {
  const div = document.getElementById("carrinho")
  div.innerHTML = ""

  carrinho.forEach(c => {
    div.innerHTML += `
      <div class="box">
        ${c.nome} | Qtd: ${c.qtd}
        <button onclick="remover(${c.id})">Remover</button>
      </div>
    `
  })
}

// ===== ADICIONAR =====
function adicionar(id) {
  const produto = produtos.find(p => p.id === id)
  const item = carrinho.find(c => c.id === id)

  if (produto.estoque === 0) {
    alert("Sem estoque")
    return
  }

  if (item) {
    item.qtd++
  } else {
    carrinho.push({ id: produto.id, nome: produto.nome, qtd: 1 })
  }

  produto.estoque--
  salvar()
  renderProdutos()
  renderCarrinho()
}

// ===== REMOVER =====
function remover(id) {
  const item = carrinho.find(c => c.id === id)
  const produto = produtos.find(p => p.id === id)

  produto.estoque += item.qtd
  carrinho = carrinho.filter(c => c.id !== id)

  salvar()
  renderProdutos()
  renderCarrinho()
}

// ===== FINALIZAR =====
function finalizar() {
  carrinho = []
  salvar()
  renderCarrinho()
  alert("Compra finalizada")
}

// ===== INICIAL =====
renderProdutos()
renderCarrinho()
