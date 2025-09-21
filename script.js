document.getElementById('login-btn').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        alert('Inicio de sesión simulado. ¡Bienvenido!');
    } else {
        alert('Por favor, ingresa tu usuario y contraseña.');
    }
});