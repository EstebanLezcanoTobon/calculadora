
const formulario = document.getElementById('formCalculadora');
const divResultado = document.getElementById('resultado');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    const num1 = parseFloat(document.getElementById('numero1').value);
    const num2 = parseFloat(document.getElementById('numero2').value);
    
    const operacionSeleccionada = document.querySelector('input[name="operacion"]:checked').value;
    
    let resultado;
    
    switch(operacionSeleccionada) {
        case 'sumar':
            resultado = num1 + num2;
            break;
        case 'restar':
            resultado = num1 - num2;
            break;
        case 'multiplicar':
            resultado = num1 * num2;
            break;
        case 'dividir':
            if (num2 === 0) {
                alert('No se puede dividir por cero');
                return;
            }
            resultado = num1 / num2;
            break;
    }
    divResultado.style.display = 'block';
    divResultado.innerHTML = `Resultado: ${resultado}`;
});