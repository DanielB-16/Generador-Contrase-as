function generar() {
    const longitud = parseInt(document.getElementById("longitud").value);
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]";
    let contraseña = "";

    for (let i = 0; i < longitud; i++) {
        contraseña += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }

    document.getElementById("resultado").value = contraseña;
}

function copiar() {
    const resultado = document.getElementById("resultado");
    resultado.select();
    resultado.setSelectionRange(0, 99999);
    document.execCommand("copy");
    alert("Contraseña copiada al portapapeles");
}
