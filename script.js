let peso = parseInt(prompt("Digite seu peso"))
let altura = parseFloat(prompt("Digite sua altura"))

let altura2 = altura * altura
let imc = peso / altura2
 
alert (`seu imc é de ${imc.toFixed(1)}`)

if ( imc < 18.5) {
     alert (`vc esta abaixo do peso`)
}
else if ( imc > 18.5 && imc < 24.9) { 
    alert (`vc esta com o peso normal`) 
}
else if (imc > 25 && imc < 29.9) {
    alert (`vc esta sobrepeso`) 
}
else if (imc > 30) {
    alert (`vc esta obeso`)
}