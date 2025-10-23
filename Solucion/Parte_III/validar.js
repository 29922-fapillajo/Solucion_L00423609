function validarContacto() {
    
    var correo = document.getElementById('correo').value;
    var telefono = document.getElementById('telefono').value;

    var expresionCorreo = /^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;
    if (!expresionCorreo.test(correo)) {
        alert('El formato del correo electrónico no es válido.');
        return false;
    }

    // 2. Validación de Teléfono
    if (telefono.length !== 10 || isNaN(telefono)) {
        alert('El teléfono debe tener exactamente 10 dígitos numéricos.');
        return false;
    }

    // Si todo es válido
    console.log('Validación exitosa');
    return true; 
}

function enviarFormulario(boton) {
    if (!validarContacto()) {
        return; 
    }
    
    // 1. Deshabilitar el botón
    boton.disabled = true;
    
    // 2. Cambiar el mensaje
    boton.value = "Enviando datos ..........";
    
    // 3. Enviar el formulario
    boton.form.submit();
}