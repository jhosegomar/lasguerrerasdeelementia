const sectionSeleccionarAtaque = document.getElementById('seleccionar-ataque')
const sectionSeleccionarReiniciar = document.getElementById('reiniciar')
const botonPrincesaJugador = document.getElementById('boton-princesa')
const botonFuego = document.getElementById('boton-fuego')
const botonAgua = document.getElementById('boton-agua')
const botonTierra = document.getElementById('boton-tierra')
const botonAire = document.getElementById('boton-aire')
const botonReiniciar = document.getElementById('boton-reiniciar')

const sectionSeleccionarPrincesa = document.getElementById('seleccionar-princesa')
const inputMarina = document.getElementById('marina')
const inputGaia = document.getElementById('gaia')
const inputAeris = document.getElementById('aeris')
const inputIgnia = document.getElementById('ignia')
const spanPrincesaJugador = document.getElementById('princesa-jugador')

const spanPrincesaEnemigo = document.getElementById('princesa-enemigo')

const spanVidasJugador = document.getElementById('vidas-jugador')
const spanVidasEnemigo = document.getElementById('vidas-enemigo')

const sectionMensajes = document.getElementById('resultado')
const ataquesDelJugador = document.getElementById('ataques-del-jugador')
const ataquesDelEnemigo = document.getElementById('ataques-del-enemigo')

let ataqueJugador
let ataqueEnemigo
let vidasJugador = 3
let vidasEnemigo = 3

function iniciarJuego() {
    
    sectionSeleccionarAtaque.style.display = 'none'
    sectionSeleccionarReiniciar.style.display = 'none'    
    botonPrincesaJugador.addEventListener('click', seleccionarPrincesaJugador)   
    botonFuego.addEventListener('click', ataqueFuego)    
    botonAgua.addEventListener('click', ataqueAgua)   
    botonTierra.addEventListener('click', ataqueTierra)   
    botonAire.addEventListener('click', ataqueAire)   
    botonReiniciar.addEventListener('click', reiniciarJuego)
}

function seleccionarPrincesaJugador() {    
    sectionSeleccionarPrincesa.style.display = 'none'    
    sectionSeleccionarAtaque.style.display = 'flex'  
    
    if (inputMarina.checked) {
        spanPrincesaJugador.innerHTML = 'Marina'
    } else if (inputGaia.checked) {
        spanPrincesaJugador.innerHTML = 'Gaia'
    } else if (inputAeris.checked) {
        spanPrincesaJugador.innerHTML = 'Aeris'
    } else if (inputIgnia.checked) {
        spanPrincesaJugador.innerHTML = 'Ignia'
    } else {
        spanPrincesaJugador.innerHTML = 'Sin princesa'
    }

    seleccionarPrincesaEnemigo()
}

function seleccionarPrincesaEnemigo() {
    let princesaAleatoria = aleatorio(1,4)
    
    if (princesaAleatoria == 1) {
        spanPrincesaEnemigo.innerHTML = 'Marina'
    } else if (princesaAleatoria == 2) {
        spanPrincesaEnemigo.innerHTML = 'Gaia'
    } else if (princesaAleatoria == 3) {
        spanPrincesaEnemigo.innerHTML = 'Aeris'
    } else {
        spanPrincesaEnemigo.innerHTML = 'Ignia'
    }
}

function ataqueFuego() {
    ataqueJugador = 'Fuego'
    ataqueAleatorioEnemigo()
}
function ataqueAgua() {
    ataqueJugador = 'Agua'
    ataqueAleatorioEnemigo()
}
function ataqueTierra() {
    ataqueJugador = 'Tierra'
    ataqueAleatorioEnemigo()
}
function ataqueAire() {
    ataqueJugador = 'Aire'
    ataqueAleatorioEnemigo()
}

function ataqueAleatorioEnemigo() {
    let ataqueAleatorio = aleatorio(1,4)

    if (ataqueAleatorio == 1) {
        ataqueEnemigo = 'Fuego'
    } else if (ataqueAleatorio == 2) {
        ataqueEnemigo = 'Agua'
    } else if (ataqueAleatorio == 3) {
        ataqueEnemigo = 'Tierra'
    } else {
        ataqueEnemigo = 'Aire'
    }
    combate()
}

function combate() {
    if(ataqueEnemigo == ataqueJugador){
       crearMensaje("EMPATE 🤣")        
    } else if (ataqueJugador == 'Fuego' && ataqueEnemigo == 'Aire'){
        crearMensaje("Ganaste 😍")
        vidasEnemigo--
        spanVidasEnemigo.innerHTML = vidasEnemigo       
    } else if (ataqueJugador == 'Agua' && ataqueEnemigo == 'Fuego'){
        crearMensaje("Ganaste 😍")
        vidasEnemigo--
        spanVidasEnemigo.innerHTML = vidasEnemigo        
    } else if (ataqueJugador == 'Tierra' && ataqueEnemigo == 'Agua'){
        crearMensaje("Ganaste 😍")
        vidasEnemigo--
        spanVidasEnemigo.innerHTML = vidasEnemigo
    } else if (ataqueJugador == 'Aire' && ataqueEnemigo == 'Tierra'){
        crearMensaje("Ganaste 😍")
        vidasEnemigo--
        spanVidasEnemigo.innerHTML = vidasEnemigo       
    } else {
        crearMensaje("Perdiste 😢")
        vidasJugador-- 
        spanVidasJugador.innerHTML = vidasJugador
    }
    revisarVidas()        
}             

function revisarVidas() {
    if (vidasEnemigo == 0) {
        crearMensajeFinal("¡FELICIDADES! Tu princesa fue la vencedora 😍")
    } else if (vidasJugador == 0) {
        crearMensajeFinal("Lo siento, tu princesa fue vencida 😢")
    }
}

function crearMensaje(resultado) {    
    let nuevoAtaqueDelJugador = document.createElement('p')
    let nuevoAtaqueDelEnemigo = document.createElement('p')
    sectionMensajes.innerHTML = resultado
    nuevoAtaqueDelJugador.innerHTML = ataqueJugador
    nuevoAtaqueDelEnemigo.innerHTML = ataqueEnemigo   
    ataquesDelJugador.appendChild(nuevoAtaqueDelJugador)
    ataquesDelEnemigo.appendChild(nuevoAtaqueDelEnemigo)
}

function crearMensajeFinal(resultadoFinal) {    
    sectionMensajes.innerHTML = resultadoFinal    
    botonFuego.disabled = true    
    botonAgua.disabled = true    
    botonTierra.disabled = true    
    botonAire.disabled = true    
    sectionSeleccionarReiniciar.style.display = 'block'
}

function reiniciarJuego(){
    location.reload()
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

window.addEventListener('load', iniciarJuego)