
let caixaDeFrutas = [];


const input = document.getElementById("inputFruta");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("listaFrutas");
const contador = document.getElementById("contador");


botao.addEventListener("click", function() {
    let fruta = input.value.trim();

   
    if (fruta === "") {
        alert("Escreva o nome de uma fruta!");
        return;
    }

    
    caixaDeFrutas.push(fruta);


    caixaDeFrutas.sort();


    input.value = "";

  
    desenharLista();
});

function desenharLista() {
    
    lista.innerHTML = "";

    caixaDeFrutas.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });

    
    contador.innerText = caixaDeFrutas.length;
}