// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];




function agregarAmigo() {
    let nombre = document.getElementById("amigo").value;

    //Si no se escribe ningún número
    if (nombre === '') {
        alert('Debes ingresar un nombre');
    }else {
        listaAmigos.push(nombre);
        console.log (listaAmigos); 
        document.getElementById("amigo").value = '';
    }
}
