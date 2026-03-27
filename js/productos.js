const productos = [
    { id: 1, nombre: "Laptop", precio: 8500, img: "img/productos/laptop.jpg", desc: "Laptop con procesador i5 y 8GB RAM" },
    { id: 2, nombre: "Mouse", precio: 200, img: "img/productos/mouse.jpg", desc: "Mouse ergonómico con sensor óptico" },
    { id: 3, nombre: "Teclado", precio: 500, img: "img/productos/teclado.jpg", desc: "Teclado mecánico con retroiluminación" },
    { id: 4, nombre: "Audífonos", precio: 700, img: "img/productos/audifonos.jpg", desc: "Audífonos inalámbricos con sonido HD" },
    { id: 5, nombre: "Monitor", precio: 3000, img: "img/productos/monitor.jpg", desc: "Monitor Full HD 24 pulgadas" },
    { id: 6, nombre: "USB", precio: 150, img: "img/productos/usb.jpg", desc: "USB 32GB velocidad alta" }
];

const contenedor = document.getElementById("productos");
contenedor.innerHTML = "";

productos.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${prod.img}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>${prod.desc}</p>
        <p>$${prod.precio}</p>
        <button data-id="${prod.id}">Agregar</button>
    `;

    contenedor.appendChild(card);
});