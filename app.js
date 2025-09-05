// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listadoAmigos = [];

function agregarAmigo() {
    let nombre = document.getElementById("amigo").value;

    //Si no se escribe ningún número
    if (nombre === '') {
        alert('Debes ingresar un nombre');
    }else {
        listadoAmigos.push(nombre);
        console.log (listadoAmigos); 
        document.getElementById("amigo").value = '';
        crearLista(); // actualiza la vista en pantalla
    }
};

function crearLista(){
 let elementoHtml = document.getElementById("listaAmigos");
 elementoHtml.innerHTML = ""; // limpiar lista antes de actualizar
for (let i = 0; i < listadoAmigos.length; i++){
    elementoHtml.innerHTML += `<li>${listadoAmigos[i]}</li>`;
}
}

function sortearAmigo(){
    // Validar que hay nombres escritos
if (listadoAmigos.length === 0){
    alert("Debes ingresar un nombre");
    return;
}

// Generar un índice aleatorio
let indice = Math.floor(Math.random() * listadoAmigos.length);

// Obtener el nombre sorteado
let amigoSorteado = listadoAmigos[indice];

//Mostrar el resultado
document.getElementById("resultado").innerHTML = `El amigo secreto es: ${amigoSorteado}`;
}