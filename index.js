console.log("Ejecutando JS correctamente!");
// ESCRIBA SU CODIGO ACA, LUEGO DE ESTE COMENTARIO.


let contador = 0;

document.getElementById("btn__add").onclick = function(){
    contador = contador + 1;
    document.getElementById("result_number").innerHTML = contador;
}

document.getElementById("btn__substract").onclick = function(){
    if (result_number.innerHTML < 1) {
        btn_substract.disabled = true
    } else {
    contador = contador - 1;
    document.getElementById("result_number").innerHTML = contador;
    }
}

// extra :D

document.getElementById("reset_button").onclick = function(){
    contador = 0
    document.getElementById("result_number").innerHTML = contador;
}