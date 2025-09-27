let inputLibra = document.querySelector(".inputLibra");
let añosInput = document.querySelector(".añosInput");
let interesInput = document.querySelector(".interesInput");
let circuloTres = document.querySelector(".circuloTres");
let circuloDos = document.querySelector(".circuloDos");
let primerRadio = document.querySelector(".primerRadio");
let segundoRadioo = document.querySelector(".segundoRadioo");
let aceptar = document.querySelector(".aceptar");
let formuDer = document.querySelector(".formuDer");
let respuesta;
let limpiarTodo = document.querySelector(".limpiarTodo")


circuloTres.value = 1



function eleccionUno() {
    circuloTres.value = 1;
    circuloDos.value = 0;
    circuloTres.style.backgroundColor = "yellow";
    circuloTres.style.border = "1px solid yellow";
    primerRadio.style.border = "1px solid yellow";
    circuloDos.style.backgroundColor = "white";
    circuloDos.style.border = "1px solid black";
    segundoRadioo.style.border = "1px solid black";
}
function eleccionDos() {
    circuloDos.value = 1;
    circuloTres.value = 0;
    circuloDos.style.backgroundColor = "yellow";
    circuloDos.style.border = "1px solid yellow";
    segundoRadioo.style.border = "1px solid yellow";
    circuloTres.style.backgroundColor = "white";
    circuloTres.style.border = "1px solid black";
    primerRadio.style.border = "1px solid black";
}

function clico(este) {
    let resultado = 0;
    let respustaMesesTotal = 0
    let meses = añosInput.value * 12
    let resultadoSinteres = 0;
    let soloInteres = 0;

    if (inputLibra.value == "") {
        let libraSimbolo = document.querySelector(".libraSimbolo");
        libraSimbolo.style.backgroundColor = "red";
        libraSimbolo.style.border = "red";
        inputLibra.style.border = "1px solid red"
    }
    if (añosInput.value == "") {
        let añosDiv = document.querySelector(".añosDiv");
        añosDiv.style.backgroundColor = "red";
        añosDiv.style.border = "red";
        añosInput.style.border = "1px solid red"
    }
    if (interesInput.value == "") {
        let interesDiv = document.querySelector(".interesDiv");
        interesDiv.style.backgroundColor = "red";
        interesDiv.style.border = "red";
        interesInput.style.border = "1px solid red"
    }


    if (circuloTres.value == 1) {
        resultado = inputLibra.value * interesInput.value / 100;
        resultado += parseFloat(inputLibra.value)
        resultado /= meses;
        respustaMesesTotal = resultado * meses;
        mostrar(resultado, respustaMesesTotal);
    }
    if (circuloDos.value == 1) {
        resultadoSinteres = inputLibra.value / meses;
        resultado = inputLibra.value * interesInput.value / 100;
        resultado += parseFloat(inputLibra.value)
        resultado /= meses;
        resultado -= resultadoSinteres
        soloInteres = inputLibra.value * interesInput.value / 100;

        mostrarInteres(resultado, soloInteres)

    }
}

function mostrar(resultado, respustaMesesTotal) {
    formuDer.innerHTML = `
      <div class="letrasArriba">
      <h3>Your results</h3>
      <p>Your results are shown below based the information you provided. Tod adjust the results, edit the form and click "calculate repayments" again.</p>
      </div>
      <div class="central">
        <div class="centrlSuperior">
          <p>Your monthly repayments</p>
          <h1>${resultado}</h1>
          </div>

       <div class="centralInferior">
        <p>Total you´ll repay over the therm</p>
        <h2>${respustaMesesTotal}</h2>
        </div>   
        </div>
      `
}
function mostrarInteres(resultado, soloInteres) {
    formuDer.innerHTML = `
      <div class="letrasArriba">
      <h3>Your results</h3>
      <p>Your results are shown below based the information you provided. Tod adjust the results, edit the form and click "calculate repayments" again.</p>
      </div>
      <div class="central">
        <div class="centrlSuperior">
          <p>Your monthly interes</p>
          <h1>${resultado}</h1>
          </div>

       <div class="centralInferior">
        <p>Total interes you´ll repay</p>
        <h2>${soloInteres}</h2>
        </div>   
        </div>
      `

}

function borrar() {
    let input = document.querySelectorAll("input");
    for (x = 0; x <= input.length - 1; x++) {
        input[x].value = "";
    }
}


aceptar.addEventListener("click", clico)


limpiarTodo.addEventListener("click", borrar)

inputLibra.addEventListener("click", colorLibra => {
    let libraSimbolo = document.querySelector(".libraSimbolo");
    libraSimbolo.style.backgroundColor = "yellow";
    libraSimbolo.style.border = "yellow";
    inputLibra.style.border = "1px solid yellow"
})

añosInput.addEventListener("click", colorLibra => {
    let añosDiv = document.querySelector(".añosDiv");
    añosDiv.style.backgroundColor = "yellow";
    añosDiv.style.border = "yellow";
    añosInput.style.border = "1px solid yellow"
})

interesInput.addEventListener("click", colorLibra => {
    let interesDiv = document.querySelector(".interesDiv");
    interesDiv.style.backgroundColor = "yellow";
    interesDiv.style.border = "yellow";
    interesInput.style.border = "1px solid yellow"
})


