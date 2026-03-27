let carrito = [];

const data = localStorage.getItem("carrito");
if (data) carrito = JSON.parse(data);

const listaCarrito = document.getElementById("lista-carrito");
const subtotalHTML = document.getElementById("subtotal");
const ivaHTML = document.getElementById("iva");
const totalHTML = document.getElementById("total");
const contador = document.getElementById("contador");

document.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON" && e.target.dataset.id) {
        agregarAlCarrito(parseInt(e.target.dataset.id));
    }
});

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const existe = carrito.find(p => p.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    actualizarCarrito();
    mostrarMensaje(`${producto.nombre} agregado al carrito`);
    animarCarrito();
}

function eliminarProducto(id) {
    const producto = carrito.find(p => p.id === id);
    carrito = carrito.filter(p => p.id !== id);
    actualizarCarrito();
    mostrarMensaje(`${producto.nombre} eliminado del carrito`);
}

function modificarCantidad(id, cambio) {
    const producto = carrito.find(p => p.id === id);
    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        eliminarProducto(id);
    } else {
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    listaCarrito.innerHTML = "";

    carrito.forEach(prod => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${prod.nombre} - $${prod.precio}</span>
            <div>
                <button onclick="modificarCantidad(${prod.id}, -1)">-</button>
                <span>${prod.cantidad}</span>
                <button onclick="modificarCantidad(${prod.id}, 1)">+</button>
                <button onclick="eliminarProducto(${prod.id})">X</button>
            </div>
        `;

        listaCarrito.appendChild(li);
    });

    // Contador
    let totalItems = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    contador.textContent = totalItems;

    calcularTotal();

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function calcularTotal() {
    let subtotal = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    let iva = subtotal * 0.16;
    let total = subtotal + iva;

    subtotalHTML.textContent = subtotal.toFixed(2);
    ivaHTML.textContent = iva.toFixed(2);
    totalHTML.textContent = total.toFixed(2);
}

document.getElementById("vaciar-carrito").addEventListener("click", () => {
    carrito = [];
    actualizarCarrito();
    mostrarMensaje("Carrito vaciado");
});

function mostrarMensaje(texto) {
    const mensaje = document.createElement("div");
    mensaje.className = "mensaje";
    mensaje.textContent = texto;
    document.body.appendChild(mensaje);

    setTimeout(() => mensaje.remove(), 2500);
}

function animarCarrito() {
    const carritoDiv = document.querySelector(".carrito");
    carritoDiv.classList.add("agregado");
    setTimeout(() => carritoDiv.classList.remove("agregado"), 300);
}