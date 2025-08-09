const cronometro = document.getElementById('cronometro');
const botonInicioPausa = document.getElementById('boton-inicio-pausa');
const botonReiniciar = document.getElementById('boton-reiniciar');

let [horas, minutos, segundos] = [0, 0, 0];

let intervaloDeTiempo;
let estadoCronometro = 'detenido'; // 'detenido' o 'corriendo'

function actualizarDisplay() {
    segundos++;
    if (segundos === 60) {
        segundos = 0;
        minutos++;
        if (minutos === 60) {
            minutos = 0;
            horas++;
        }
    }

    const segundosFormato = asignarFormato(segundos);
    const minutosFormato = asignarFormato(minutos);
    const horasFormato = asignarFormato(horas);

    cronometro.innerText = `${horasFormato}:${minutosFormato}:${segundosFormato}`;
}

function asignarFormato(unidadDeTiempo) {
   // return unidadDeTiempo < 10 ? `0${unidadDeTiempo}` : unidadDeTiempo;
   return unidadDeTiempo < 10 ? '0' + unidadDeTiempo : unidadDeTiempo;
}

botonInicioPausa.addEventListener('click', function() {
    if (estadoCronometro === 'detenido') {
        intervaloDeTiempo = window.setInterval(actualizarDisplay, 1000);
        botonInicioPausa.innerHTML = '<i class="bi bi-pause-fill"></i>';
        botonInicioPausa.classList.remove('iniciar');
        botonInicioPausa.classList.add('pausar');
        estadoCronometro = 'corriendo';
    }else {
        window.clearInterval(intervaloDeTiempo);
        botonInicioPausa.innerHTML = '<i class="bi bi-play-fill"></i>';
        botonInicioPausa.classList.remove('pausar');
        botonInicioPausa.classList.add('iniciar');
        estadoCronometro = 'detenido';
    }
    });

    botonReiniciar.addEventListener('click', function() {
        window.clearInterval(intervaloDeTiempo);
        [horas, minutos, segundos] = [0, 0, 0];

        // Reiniciar el cronómetro
        cronometro.innerText = '00:00:00';

        // Actualizar botones
        botonInicioPausa.innerHTML = '<i class="bi bi-play-fill"></i>';
        botonInicioPausa.classList.remove('pausar');
        botonInicioPausa.classList.add('iniciar');

        // Reiniciar el estado del cronómetro
        estadoCronometro = 'detenido';
    });