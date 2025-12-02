const CalcularMedia = () => {
    let n1 = Number(document.getElementById('n1').value)
    let n2 = Number(document.querySelector('#n2').value)

    let resposta = document.querySelector('p')
    let media = (n1 + n2 * n2) / 2
    resposta.innerHTML = `Seu IMC é: ${media}` 
}
