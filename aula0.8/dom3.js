let primeiro_elemento = document.querySelector('#titulo');
primeiro_elemento.style.color = "red"

let segundo_elemento = document.querySelector('p');
segundo_elemento.innerHTML = 'S.C. Internacional'

let terceiro_elemento = document.querySelectorAll('li')
// [0]
// terceiro_elemento.style.color = 'green'
for (let i = 0; i < terceiro_elemento.length; i++) {
    terceiro_elemento[i].style.color = 'green'
}