document.addEventListener('DOMContentLoaded', () => {
    // 1. Buscamos todas las casillas de verificación en tu página
    const todasLasCasillas = document.querySelectorAll('input[type="checkbox"]');

    // 2. Recorremos cada casilla una por una
    todasLasCasillas.forEach((casilla, indice) => {
        // Creamos un ID único para cada casilla basado en su posición (ej: casilla_0, casilla_1)
        const idUnico = 'casilla_' + indice;

        // CARGAR: Verificamos si hay algo guardado en la memoria para este ID
        const estadoGuardado = localStorage.getItem(idUnico);
        
        // Si la memoria dice 'true' (verdadero), marcamos la casilla
        if (estadoGuardado === 'true') {
            casilla.checked = true;
        }

        // GUARDAR: Cada vez que hagas clic en una casilla...
        casilla.addEventListener('change', () => {
            // Guardamos su nuevo estado (marcado o desmarcado) en la memoria
            localStorage.setItem(idUnico, casilla.checked);
        });
    });
});