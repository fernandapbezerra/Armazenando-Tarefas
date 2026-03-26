const inputTarefa = document.getElementById("input-tarefa");
const botaoAdicionar = document.getElementById("botao-adicionar");
const listaTarefas = document.getElementById("lista-tarefas");
let tarefas = [];
//funcao para salvar tarefas
function salvarTarefas() {
    /*localStorage: Armazenamento local do navegador. 
     setItem: Salva no armazenamento o conteudo recebido. 
     JSON.stringify: Pega a lista de tarefas converte para texto e armazena esse texto*/
     localStorage.setItem("tarefas", JSON.stringify(tarefas)); 
}
//funcao para mostrar tarefas
function mostrarTarefas(){
    listaTarefas.innerHTML = "";
    for(let i = 0; i < tarefas.length; i++) {
      const li = document.createElement("li");
      li.innerText = tarefas[i]
      const botaoRemover = document.createElement("button");
      botaoRemover.innerText =  "🗑️";
      botaoRemover.className = "botao-remover";
      botaoRemover.addEventListener("click", () => {
                removerTarefas(i);
      })
      li.appendChild(botaoRemover);
      listaTarefas.appendChild(li);
    }
}
function removerTarefas(posicaoTarefa){
  //splice: Posicao inicial, qtde_itens
  tarefas.splice(posicaoTarefa,1);
  //depois de remover chamo a funcao de salvar no localstrorage
  salvarTarefas();
}
//funcao para adicionar tarefas
function adicionarTarefas(){
  const valorTarefa = inputTarefa.value;
  if(valorTarefa === ""){
    alert("Digite uma tarefa! ");
    return; //Nao deixa que a tarefa vazia apareca na tela
  }
  tarefas.push(valorTarefa); //Adiciona a tarefa digitada dentro do array
  inputTarefa.value = "";
  salvarTarefas();
  mostrarTarefas(); 
}
//funcao para carregar tarefas salvas no LocalStorage:
function carregarTarefas(){
  const tarefasSalvas = localStorage.getItem("tarefas");
  if(tarefasSalvas){
    tarefas = JSON.parse(tarefasSalvas); //transforma texto em array.
    mostrarTarefas();
  }
}
botaoAdicionar.addEventListener("click", adicionarTarefas);
carregarTarefas();  