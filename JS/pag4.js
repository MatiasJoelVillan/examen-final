function mostrarDanza() {

    let danza = document.getElementById("danza").value;
    let resultado = document.getElementById("resultado");

    if (danza == "Morenada") {
        resultado.innerHTML = "<h2>Morenada</h2><p>Es una de las danzas más representativas de Bolivia.</p>";}
    else if (danza == "Diablada") {
        resultado.innerHTML = "<h2>Diablada</h2><p>Representa la lucha entre el bien y el mal.</p>";}
    else if (danza == "Caporales") {
        resultado.innerHTML = "<h2>Caporales</h2><p>Danza caracterizada por su energía y fuerza.</p>";}
    else if (danza == "Tinku") {
        resultado.innerHTML = "<h2>Tinku</h2><p>Inspirada en los enfrentamientos rituales andinos.</p>";}
    else if (danza == "Llamerada") {
        resultado.innerHTML = "<h2>Llamerada</h2><p>Representa el trabajo de los pastores de llamas.</p>";}
    else {
        resultado.innerHTML = "<p>Seleccione una danza.</p>";}
}