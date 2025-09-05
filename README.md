
# 🎁 Juego del Amigo Secreto

Este es un proyecto simple en **JavaScript**, **HTML** y **CSS** que permite:

- Agregar amigos a una lista.
- Visualizar los amigos agregados en una lista `<ul>`.
- Sortear de manera aleatoria un **amigo secreto** usando `Math.random()` y `Math.floor()`.

---

## 🚀 Funcionalidades

1. **Agregar amigos**
   - Los nombres se ingresan en un input de texto.
   - Se almacenan en un array `listadoAmigos`.
   - La lista se actualiza automáticamente en pantalla.

2. **Mostrar lista**
   - Cada nombre se agrega como un elemento `<li>`.
   - Se usa `innerHTML` para limpiar la lista y evitar duplicados.

3. **Sortear amigo secreto**
   - Se valida que el array no esté vacío.
   - Se genera un índice aleatorio con:
     ```js
     let indice = Math.floor(Math.random() * listadoAmigos.length);
     ```
   - Se muestra en pantalla el nombre sorteado.

---

## 🛠️ Tecnologías utilizadas

- **HTML5** → estructura del proyecto  
- **CSS3** → estilos 
- **JavaScript** → lógica del juego  

---



