/**
 * EJERCICIO 1: SIMULADOR DE TRANSFERENCIA DE CALOR
 */
function calcularEnfriamiento() {
    const t0 = parseFloat(document.getElementById('t0').value);
    const ts = parseFloat(document.getElementById('ts').value);
    const k = parseFloat(document.getElementById('k').value);
    const t = parseFloat(document.getElementById('t').value);
    const contenedorResultado = document.getElementById('resultado-calor');

    if (isNaN(t0) || isNaN(ts) || isNaN(k) || isNaN(t)) {
        contenedorResultado.innerHTML = "ERROR: Todos los parámetros térmicos deben ser numéricos.";
        contenedorResultado.classList.add('error');
        return;
    }

    const exponente = -k * t;
    const temperaturaFinal = ts + (t0 - ts) * Math.exp(exponente);
    const resultadoRedondeado = Math.round(temperaturaFinal);

    contenedorResultado.classList.remove('error');
    contenedorResultado.innerHTML = `T = ${resultadoRedondeado} °C`;
}

/**
 * EJERCICIO 2: CALCULADOR DE COMBINACIONES COMPLEJAS
 */
function calcularFactorial(numero) {
    let resultado = 1n;
    for (let i = 2; i <= numero; i++) {
        resultado *= BigInt(i);
    }
    return resultado;
}

function obtenerCombinaciones(n, r) {
    if (r > n) return 0n;
    const numerador = calcularFactorial(n);
    const denominador = calcularFactorial(r) * calcularFactorial(n - r);
    return numerador / denominador;
}

function calcularCombinacionesSorteo() {
    const n1 = parseInt(document.getElementById('n1').value);
    const r1 = parseInt(document.getElementById('r1').value);
    const n2 = parseInt(document.getElementById('n2').value);
    const r2 = parseInt(document.getElementById('r2').value);
    const contenedorResultado = document.getElementById('resultado-combinaciones');

    if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
        contenedorResultado.innerHTML = "ERROR: Los elementos no pueden ser negativos.";
        contenedorResultado.classList.add('error');
        return;
    }

    if (r1 > n1) {
        contenedorResultado.innerHTML = "ERROR CRÍTICO (Grupo 1): r₁ no puede ser mayor que n₁.";
        contenedorResultado.classList.add('error');
        return;
    }
    
    if (r2 > n2) {
        contenedorResultado.innerHTML = "ERROR CRÍTICO (Grupo 2): r₂ no puede ser mayor que n₂.";
        contenedorResultado.classList.add('error');
        return;
    }

    const combinacionesGrupo1 = obtenerCombinaciones(n1, r1);
    const combinacionesGrupo2 = obtenerCombinaciones(n2, r2);
    const totalCombinaciones = combinacionesGrupo1 * combinacionesGrupo2;

    contenedorResultado.classList.remove('error');
    contenedorResultado.innerHTML = totalCombinaciones.toLocaleString('es-ES') + " combinaciones";
}