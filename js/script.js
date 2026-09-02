function mostrarLogin() {
    document.getElementById("registro").classList.remove("activo");
    document.getElementById("login").classList.add("activo");
}


function mostrarRegistro() {
    document.getElementById("login").classList.remove("activo");
    document.getElementById("registro").classList.add("activo");
}


function cerrarVentanas() {
    document.getElementById("login").classList.remove("activo");
    document.getElementById("registro").classList.remove("activo");
}

    document.getElementById("botonMenu").addEventListener("click", function() {
    document.getElementById("menu").classList.toggle("activo");
});

function comprarCafe() {
    alert("Gracias por tu interés en Matez Coffee ☕");
}


document.getElementById("formLogin").addEventListener("submit", function(event) {

    event.preventDefault();

    let correo = document.getElementById("correoLogin").value;
    let contraseña = document.getElementById("passwordLogin").value;

    if (correo === "" || contraseña === "") {

        alert("Por favor completa todos los campos.");

    } else {

        alert("Inicio de sesión realizado correctamente.");

        document.getElementById("formLogin").reset();

        cerrarVentanas();
    }

});


document.getElementById("formRegistro").addEventListener("submit", function(event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let correo = document.getElementById("correoRegistro").value;
    let contraseña = document.getElementById("passwordRegistro").value;
    let confirmar = document.getElementById("confirmarPassword").value;


    if (
        nombre === "" ||
        apellido === "" ||
        correo === "" ||
        contraseña === "" ||
        confirmar === ""
    ) {

        alert("Por favor completa todos los campos.");

        return;
    }


    if (contraseña !== confirmar) {

        alert("Las contraseñas no coinciden.");

        return;
    }


    alert("Cuenta creada correctamente. ¡Bienvenido a Matez Coffee! ☕");

    document.getElementById("formRegistro").reset();

    cerrarVentanas();

});