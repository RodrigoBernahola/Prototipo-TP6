// Credenciales hardcodeadas
const CREDENCIALES_USUARIO = {
  username: "user", 
  password: "pass123",
}
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault()

  const username = document.getElementById("username").value
  const password = document.getElementById("password").value
  const errorMessage = document.getElementById("errorMessage")

  // Validar credenciales
  if (CREDENCIALES_USUARIO.username === username && CREDENCIALES_USUARIO.password === password) {
    // Guardar usuario en sessionStorage
    sessionStorage.setItem("usuario", username)
    // Redirigir a página de compra
    window.location.href = "compra.html"
  } else {
    errorMessage.textContent = "Usuario o contraseña incorrectos"
    errorMessage.classList.add("show")
  }
})
