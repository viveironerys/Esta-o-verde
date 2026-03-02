let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let vendas = JSON.parse(localStorage.getItem("vendas")) || [];
let carrinho = [];
let totalVenda = 0;
let caixaAberto = false;
let valorCaixa = 0;

// LOGIN
function login(){
    if(loginInput.value==="viveiro" && senhaInput.value==="2020"){
        loginBox.classList.add("hidden");
        sistema.classList.remove("hidden");
        abrir("produtos");
        atualizarTudo();
    } else {
        loginMsg.innerText="Login incorreto!";
    }
}

// ABAS
function abrir(sec){
    ["produtos","venda","historico","caixa"].forEach(id=>{
        document.getElementById(id).classList.add("hidden");
    });
    document.getElementById(sec).classList.remove("hidden");
}

// SALVAR
function salvar(){
    localStorage.setItem("produtos",JSON.stringify(produtos));
    localStorage.setItem("vendas",JSON.stringify(vendas));
}

// PRODUTOS
function adicionarProduto(){
    let nome = nomeProduto.value.trim();
    let estoque = parseInt(estoqueProduto.value);
    let preco = parseFloat(precoProduto.value);

    if(!nome || isNaN(estoque) || isNaN(preco)) return alert("Preencha corretamente");

    let existente = produtos.find(p=>p.nome.toLowerCase()===nome.toLowerCase());

    if(existente){
        existente.estoque+=estoque;
        existente.preco=preco;
    } else {
        produtos.push({nome,estoque,preco});
    }

    nomeProduto.value="";
    estoqueProduto.value="";
    precoProduto.value="";

    salvar();
    atualizarTudo();
}

function atualizarProdutos(){
    listaProdutos.innerHTML="";
    produtos.forEach((p,i)=>{
        let alerta = p.estoque<=3 ? "<span class='baixo'>Estoque baixo</span>" : "";
        listaProdutos.innerHTML+=`
        <li class="produto-item">
            <span>
            <strong>${p.nome}</strong><br>
            Estoque: ${p.estoque} ${alerta}<br>
            R$ ${p.preco.toFixed(2)}
            </span>
            <div class="acoes">
                <button onclick="alterarEstoque(${i},1)">+</button>
                <button onclick="alterarEstoque(${i},-1)">-</button>
                <button onclick="editarPreco(${i})">✏</button>
                <button onclick="excluir(${i})">🗑</button>
            </div>
        </li>`;
    });
}

function alterarEstoque(i,val){
    produtos[i].estoque+=val;
    if(produtos[i].estoque<0) produtos[i].estoque=0;
    salvar(); atualizarTudo();
}

function editarPreco(i){
    let novo=prompt("Novo preço:");
    novo=parseFloat(novo);
    if(!isNaN(novo)) produtos[i].preco=novo;
    salvar(); atualizarTudo();
}

function excluir(i){
    if(confirm("Excluir produto?")){
        produtos.splice(i,1);
        salvar(); atualizarTudo();
    }
}

// VENDA
function atualizarSelect(){
    produtoVenda.innerHTML="";
    produtos.forEach((p,i)=>{
        produtoVenda.innerHTML+=`<option value="${i}">${p.nome}</option>`;
    });
}

function adicionarCarrinho(){
    let i = produtoVenda.value;
    let qtd = parseInt(quantidadeVenda.value);

    if(isNaN(qtd)||qtd<=0) return;

    if(qtd>produtos[i].estoque) return alert("Estoque insuficiente");

    let total = qtd*produtos[i].preco;
    carrinho.push({nome:produtos[i].nome,qtd,total});
    totalVenda+=total;
    produtos[i].estoque-=qtd;

    quantidadeVenda.value="";
    atualizarCarrinho();
    salvar();
    atualizarTudo();
}

function atualizarCarrinho(){
    listaCarrinho.innerHTML="";
    carrinho.forEach(c=>{
        listaCarrinho.innerHTML+=`<li>${c.nome} - ${c.qtd} - R$ ${c.total.toFixed(2)}</li>`;
    });
    totalVenda.innerText=totalVenda.toFixed(2);
}

function finalizarVenda(){
    if(carrinho.length===0) return;
    vendas.push({data:new Date().toLocaleString(), total:totalVenda});
    carrinho=[]; totalVenda=0;
    salvar();
    atualizarTudo();
}

// HISTÓRICO
function atualizarHistorico(){
    listaHistorico.innerHTML="";
    vendas.forEach(v=>{
        listaHistorico.innerHTML+=`<li>${v.data} - R$ ${v.total.toFixed(2)}</li>`;
    });
}

// CAIXA
function abrirCaixa(){
    valorCaixa=parseFloat(valorInicial.value)||0;
    caixaAberto=true;
    infoCaixa.innerText="Caixa aberto com R$ "+valorCaixa.toFixed(2);
}

function fecharCaixa(){
    caixaAberto=false;
    infoCaixa.innerText="Caixa fechado";
}

// ATUALIZA TUDO
function atualizarTudo(){
    atualizarProdutos();
    atualizarSelect();
    atualizarHistorico();
}
function sair(){location.reload();}