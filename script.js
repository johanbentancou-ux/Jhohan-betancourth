let carrito = [];

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: precio });
    mostrarCarrito();
    alert("¡" + nombre + " agregado correctamente!");
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total");
    const cantidad = document.getElementById("cantidad");

    lista.innerHTML = "";
    let suma = 0;

    if (carrito.length === 0) {
        lista.innerHTML = "<li>Tu carrito está vacío.</li>";
    } else {
        carrito.forEach(function(producto, index) {
            const elemento = document.createElement("li");
            const informacion = document.createElement("span");
            informacion.textContent = producto.nombre + " - $" + producto.precio.toLocaleString("es-CO");

            const boton = document.createElement("button");
            boton.textContent = "Eliminar";
            boton.onclick = function() {
                eliminarProducto(index);
            };

            elemento.appendChild(informacion);
            elemento.appendChild(boton);
            lista.appendChild(elemento);
            suma += producto.precio;
        });
    }

    cantidad.textContent = "Productos en el carrito: " + carrito.length;
    total.textContent = "Total: $" + suma.toLocaleString("es-CO");
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    mostrarCarrito();
}

function vaciarCarrito() {
    if (carrito.length === 0) {
        alert("El carrito ya está vacío.");
        return;
    }

    carrito = [];
    mostrarCarrito();
    alert("¡El carrito se ha vaciado correctamente!");
}

document.addEventListener("DOMContentLoaded", function() {
    mostrarCarrito();
});