let primeiro_elemento = window.document.getElementById(`aluno2`)
primeiro_elemento.style.color = "red"

let segundo_elemento = window.document.getElementsByClassName("lista")
segundo_elemento[0].style.color = "red"


let terceiro_elemento = window.document.getElementsByTagName('p')
// for (let num = 0; num < terceiro_elemento.length; num+) 
for (let num = 0; num < terceiro_elemento.length; num++){
    terceiro_elemento[num].style.backgraundColor = 'green'
}