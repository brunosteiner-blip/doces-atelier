// ==============================
// DOCES ATELIER
// ==============================

// Quantidade dos produtos
let quantidades = [0,0,0,0,0,0,0,0,0,0,0,0,0];

// Preço de cada produto
let precos = [
    8,8,8,8,8,
    12,12,12,12,
    5,5,5,5
];

// Mostrar número da comanda
window.onload = function(){

    let numeroComanda = localStorage.getItem("comanda");

    if(numeroComanda != null){

        let elemento = document.getElementById("comanda");

        if(elemento){
            elemento.innerHTML = numeroComanda;
        }

    }

    atualizarTotal();

}

// Botão +
function aumentar(indice){

    quantidades[indice]++;

    document.getElementById("qtd"+indice).innerHTML = quantidades[indice];

    atualizarTotal();

}

// Botão -
function diminuir(indice){

    if(quantidades[indice] > 0){

        quantidades[indice]--;

        document.getElementById("qtd"+indice).innerHTML = quantidades[indice];

        atualizarTotal();

    }

}

// Calcula o total
function atualizarTotal(){

    let total = 0;

    for(let i = 0; i < quantidades.length; i++){

        total += quantidades[i] * precos[i];

    }

    document.getElementById("total").innerHTML =
        "Total: R$ " + total.toFixed(2);

}

// Finaliza o pedido
function finalizarPedido(){

    let total = 0;

    for(let i = 0; i < quantidades.length; i++){

        total += quantidades[i] * precos[i];

    }

    localStorage.setItem("pedido", JSON.stringify(quantidades));
    localStorage.setItem("totalPedido", total.toFixed(2));

    window.location.href="final.html";

}