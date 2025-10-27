const productos = [
    {
      nombre: "zucaritas",
      descripcion: "ojuelas de mais con azucar",
      precio: 50,
      imagen: "img1.jpeg"
    },
    {
      nombre: "frootloops",
      descripcion: "cereal de colores",
      precio: 70,
      imagen: "img2.jpeg"
    },
    {
      nombre: "corspops",
      descripcion: "cereal de maiz.",
      precio: 80,
      imagen: "img3.jpeg"
    },
    {
      nombre: "chococrispis",
      descripcion: "cereal de chocolate.",
      precio: 70,
      imagen: "img4.jpeg"
    }
  ]; 
  
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  window.onload = renderizarCatalogo;
  
  
  