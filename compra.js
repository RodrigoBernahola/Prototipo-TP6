// Verificar que el usuario haya iniciado sesión
const usuario = sessionStorage.getItem("usuario")
if (!usuario) {
  window.location.href = "index.html"
}

// Mostrar mensaje de bienvenida
document.getElementById("welcomeMessage").textContent = `Bienvenido, ${usuario}`

// Precios de entradas
const PRECIOS = {
  regular: 1500,
  vip: 2500,
}

// Establecer fecha mínima (hoy)
const hoy = new Date().toISOString().split("T")[0]
document.getElementById("fechaVisita").setAttribute("min", hoy)

// Generar campos de entradas dinámicamente

// Generar campos de entradas dinámicamente
document.getElementById("cantidadEntradas").addEventListener("input", function () {
    // 1. Convertimos el valor a número
    let cantidad = Number.parseInt(this.value);

    // 2. VALIDACIÓN INMEDIATA: Verificamos si la cantidad excede el máximo
    if (cantidad > 10) {
        // Mostramos una alerta al usuario (opcional, pero recomendado)
        alert("El máximo de entradas que puedes comprar es 10.");
        // Corregimos el valor en el campo
        this.value = 10;
        // Actualizamos nuestra variable 'cantidad' al valor corregido
        cantidad = 10;
    }

    // 3. VALIDACIÓN MÍNIMA: Aseguramos que no sea menor a 1
    if (cantidad < 1 && this.value !== "") {
        this.value = 1;
        cantidad = 1;
    }

    // El resto de tu código para generar los campos permanece igual
    const container = document.getElementById("entradasContainer");
    container.innerHTML = "";

    // Si la cantidad es válida y mayor a 0, generamos los campos
    if (cantidad >= 1) {
        for (let i = 1; i <= cantidad; i++) {
            const entradaDiv = document.createElement("div");
            entradaDiv.className = "entrada-item";
            entradaDiv.innerHTML = `
                <h4>Entrada ${i}</h4>
                <div class="entrada-row">
                    <div class="form-group">
                        <label for="edad${i}">Edad del Visitante</label>
                        <input type="number" id="edad${i}" name="edad${i}" min="0" max="120" required>
                    </div>
                    <div class="form-group">
                        <label for="tipo${i}">Tipo de Entrada</label>
                        <select id="tipo${i}" name="tipo${i}" required>
                            <option value="">Seleccionar...</option>
                            <option value="regular">Regular - $${PRECIOS.regular}</option>
                            <option value="vip">VIP - $${PRECIOS.vip}</option>
                        </select>
                    </div>
                </div>
            `;
            container.appendChild(entradaDiv);
        }
    }

    // Agregar listeners para calcular total y recalcularlo ahora
    agregarListenersCalculoTotal();
    calcularTotal(); // Llamamos a calcularTotal para que se actualice si la cantidad cambia
});

// Inicializar con 1 entrada y asegurar que los listeners se apliquen
const cantidadInput = document.getElementById("cantidadEntradas");
cantidadInput.dispatchEvent(new Event("input")); // Usamos 'input' para ser consistentes
agregarListenersCalculoTotal(); // Llamamos la función una vez al cargar la página

function agregarListenersCalculoTotal() {
  const cantidad = Number.parseInt(document.getElementById("cantidadEntradas").value)
  for (let i = 1; i <= cantidad; i++) {
    const selectTipo = document.getElementById(`tipo${i}`)
    if (selectTipo) {
      selectTipo.addEventListener("change", calcularTotal)
    }
  }
}

function calcularTotal() {
  let total = 0
  const cantidad = Number.parseInt(document.getElementById("cantidadEntradas").value)

  for (let i = 1; i <= cantidad; i++) {
    const tipo = document.getElementById(`tipo${i}`)?.value
    if (tipo && PRECIOS[tipo]) {
      total += PRECIOS[tipo]
    }
  }

  document.getElementById("totalPrecio").textContent = total
}

// Validar y continuar al pago
document.getElementById("btnContinuar").addEventListener("click", function () {
  const errorMessage = document.getElementById("errorMessage")
  errorMessage.classList.remove("show")

  // Validar fecha
  const fechaVisita = document.getElementById("fechaVisita").value
  if (!fechaVisita) {
    mostrarError("Por favor, seleccione una fecha de visita")
    return
  }

  const fechaSeleccionada = new Date(fechaVisita + "T00:00:00")
  const fechaHoy = new Date(hoy + "T00:00:00")

  if (fechaSeleccionada < fechaHoy) {
    mostrarError("La fecha de visita no puede ser anterior a hoy")
    return
  }

  // Validar cantidad de entradas
  const cantidad = Number.parseInt(document.getElementById("cantidadEntradas").value)
  if (cantidad < 1 || cantidad > 10) {
    mostrarError("Debe comprar entre 1 y 10 entradas")
    return
  }

  // Validar que todos los campos de entradas estén completos
  for (let i = 1; i <= cantidad; i++) {
    const edad = document.getElementById(`edad${i}`).value
    const tipo = document.getElementById(`tipo${i}`).value

    if (!edad || !tipo) {
      mostrarError(`Por favor, complete todos los datos de la entrada ${i}`)
      return
    }

    if (Number.parseInt(edad) < 0 || Number.parseInt(edad) > 120) {
      mostrarError(`La edad de la entrada ${i} no es válida`)
      return
    }
  }

  // Validar que el total sea mayor a 0
  const total = Number.parseInt(document.getElementById("totalPrecio").textContent)
  if (total === 0) {
    mostrarError("Debe seleccionar el tipo de entrada para todas las entradas")
    return
  }

  // Guardar datos en sessionStorage
  const datosCompra = {
    usuario: usuario,
    fechaVisita: fechaVisita,
    cantidad: cantidad,
    total: total,
    entradas: [],
  }

  for (let i = 1; i <= cantidad; i++) {
    datosCompra.entradas.push({
      edad: document.getElementById(`edad${i}`).value,
      tipo: document.getElementById(`tipo${i}`).value,
    })
  }

  sessionStorage.setItem("datosCompra", JSON.stringify(datosCompra))

  // Mostrar sección de pago
  document.getElementById("pagoSection").style.display = "block"
  this.style.display = "none"

  // Scroll a la sección de pago
  document.getElementById("pagoSection").scrollIntoView({ behavior: "smooth" })
})

function mostrarError(mensaje) {
  const errorMessage = document.getElementById("errorMessage")
  errorMessage.textContent = mensaje
  errorMessage.classList.add("show")
  errorMessage.scrollIntoView({ behavior: "smooth" })
}

function procesarPago(metodo) {
  const datosCompra = JSON.parse(sessionStorage.getItem("datosCompra"))
  datosCompra.metodoPago = metodo === "efectivo" ? "Efectivo en Boletería" : "Mercado Pago"
  sessionStorage.setItem("datosCompra", JSON.stringify(datosCompra))

  // Redirigir a página de confirmación
  window.location.href = "confirmacion.html"
}
