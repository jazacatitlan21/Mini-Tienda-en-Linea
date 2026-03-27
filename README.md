MiniMarket Store

## 1. Descripción del proyecto
MiniMarket Store es una tienda digital de tecnología que permite a los usuarios **visualizar productos, agregarlos a un carrito de compras y calcular el total de su compra** de manera interactiva.  
Está construida con **HTML, CSS y JavaScript puro**, sin frameworks, cumpliendo todos los requerimientos de funcionalidad y diseño.

## 2. Cómo funciona el proyecto
1. Al abrir `index.html` en el navegador, se muestra el catálogo de productos y el carrito vacío.  
2. Cada producto tiene un botón **“Agregar”**, que añade el producto al carrito.  
3. En el carrito puedes:
   - Ver el nombre, precio y cantidad de cada producto.
   - Modificar la cantidad con los botones `+` y `-`.
   - Eliminar productos con el botón `X`.
4. Se calculan automáticamente:
   - Subtotal
   - IVA (16%)
   - Total
5. Mensajes dinámicos informan al usuario cuando agrega o elimina productos.
6. El carrito se guarda en **localStorage**, por lo que los productos permanecen al recargar la página.
7. Hay un botón **“Vaciar carrito”** que elimina todos los productos.

## 3. Funcionalidades implementadas

- Catálogo de **6 productos** con imagen, nombre, descripción y precio.  
- **Agregar productos al carrito** evitando duplicados.  
- **Modificar cantidad** con botones `+` y `-`.  
- **Eliminar productos** individualmente.  
- **Vaciar carrito** con un solo botón.  
- **Cálculo automático** de subtotal, IVA y total.  
- **Contador dinámico** de productos en el carrito.  
- **Mensajes al usuario** al agregar o eliminar productos.  
- **Animación** al agregar productos al carrito.  
- **Guardado en localStorage** para mantener el carrito al recargar la página.

## 4. Retos encontrados

- Manejar el carrito de manera que no se repitan productos y poder modificar la cantidad dinámicamente.  
- Mostrar mensajes temporales al usuario de forma elegante sin sobrecargar la página.  
- Implementar animación de “shake” en el carrito sin afectar el resto del diseño.  
- Mantener el cálculo de subtotal, IVA y total **actualizado automáticamente** cada vez que se modifica la cantidad o se eliminan productos.

## 5. Página funcional

- El proyecto **se puede abrir directamente en cualquier navegador moderno** (Chrome, Edge, Firefox).  
- No requiere servidor ni frameworks.  
- Todo el código está en **HTML, CSS y JavaScript** puros.