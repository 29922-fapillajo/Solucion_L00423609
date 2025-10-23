document.addEventListener('DOMContentLoaded', function() {
    var checkPropietario = document.getElementById('checkPropietario');
    var checkTercero = document.getElementById('checkTercero');
    var btnEnviar = document.getElementById('btnEnviarDatos');
    var formConfidencial = document.getElementById('formConfidencial');

    // Requisito 1: Habilitar "ENVIAR DATOS"
    checkPropietario.addEventListener('change', function() {
        btnEnviar.disabled = !this.checked;
    });

    // Requisito 2: Mostrar "INFORMACIÓN CONFIDENCIAL"
    checkTercero.addEventListener('change', function() {
        if (this.checked) {
            formConfidencial.style.display = 'block';
        } else {
            formConfidencial.style.display = 'none';
        }
    });
});