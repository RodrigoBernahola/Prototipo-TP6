// Credenciales hardcodeadas
const USUARIOS_VALIDOS = {
  user: "admin123",
  password: "pass123",
}

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault()

    console.log(USUARIOS_VALIDOS.name);
    console.log(USUARIOS_VALIDOS.password)

  const username = document.getElementById("username").value
  const password = document.getElementById("password").value
  const errorMessage = document.getElementById("errorMessage")

  // Validar credenciales
  if (USUARIOS_VALIDOS.user === username && USUARIOS_VALIDOS.password === password) {
    // Guardar usuario en sessionStorage
    sessionStorage.setItem("usuario", username)
    // Redirigir a página de compra
    window.location.href = "compra.html"
  } else {
    errorMessage.textContent = "Usuario o contraseña incorrectos"
    errorMessage.classList.add("show")
  }
})
