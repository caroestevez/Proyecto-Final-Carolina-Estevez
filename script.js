let carrito = [];

// Agarrar elementos
const btnCarrito = document.getElementById('btn-carrito');
const panelCarrito = document.getElementById('panel-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const contador = document.getElementById('contador');
const total = document.getElementById('total');
const btnVaciar = document.getElementById('vaciar');
const botonesAgregar = document.querySelectorAll('.boton-agregar');

// 1. Mostrar/Ocultar panel al clickear carrito
btnCarrito.addEventListener('click', () => {
  panelCarrito.classList.toggle('oculto');
});

// 2. Agregar productos
botonesAgregar.forEach(boton => {
  boton.addEventListener('click', () => {
    const id = boton.dataset.id;
    const nombre = boton.dataset.nombre;
    const precio = parseFloat(boton.dataset.precio);

    // Fijarse si ya existe en carrito
    const productoExistente = carrito.find(prod => prod.id === id);
    
    if(productoExistente){
      productoExistente.cantidad++;
    } else {
      carrito.push({id, nombre, precio, cantidad: 1});
    }

    actualizarCarrito();
  });
});

// 3. Actualizar carrito visual
function actualizarCarrito(){
  listaCarrito.innerHTML = '';
  let totalPrecio = 0;
  let totalItems = 0;

  carrito.forEach(producto => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${producto.nombre} x${producto.cantidad}</span>
      <span>$${producto.precio * producto.cantidad}</span>
    `;
    listaCarrito.appendChild(li);

    totalPrecio += producto.precio * producto.cantidad;
    totalItems += producto.cantidad;
  });

  contador.textContent = totalItems;
  total.textContent = `Total: $${totalPrecio}`;
}

// 4. Vaciar carrito
btnVaciar.addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});