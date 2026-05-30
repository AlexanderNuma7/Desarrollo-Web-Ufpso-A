let _authenticated = !!localStorage.getItem('authenticated')

export default {
  login(username, password) {
    // Simulación simple: acepta cualquier usuario/contraseña
    _authenticated = true
    localStorage.setItem('authenticated', '1')
    return Promise.resolve(true)
  },
  logout() {
    _authenticated = false
    localStorage.removeItem('authenticated')
  },
  isAuthenticated() {
    return !!_authenticated
  }
}
