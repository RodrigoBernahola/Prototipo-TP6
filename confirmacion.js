// Verificar que existan datos de compra
const datosCompra = JSON.parse(sessionStorage.getItem("datosCompra"))

if (!datosCompra) {
  window.location.href = "index.html"
}

// Mostrar detalles de la compra
document.getElementById("metodoPago").textContent = datosCompra.metodoPago
document.getElementById("fechaVisita").textContent = new Date(datosCompra.fechaVisita).toLocaleDateString("es-ES")
document.getElementById("cantidadEntradas").textContent = datosCompra.cantidad
document.getElementById("totalPrecio").textContent = datosCompra.total

// Limpiar datos de sesión después de mostrar
// sessionStorage.clear(); // Comentado para permitir ver los datos, descomentar en producción
