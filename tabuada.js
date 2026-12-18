document.getElementById("gerarTabuada").addEventListener("click",gerarTabuada)
function gerarTabuada(){
    let numString = document.getElementById("num").value
    let num = Number(numString)
    let moldura = document.getElementById("moldura")
    moldura.innerHTML = ""
    for(let i = 1;i!=11;i++){
        let linhaDiv = document.createElement("div")
        let linha = document.createElement("p");
        linhaDiv.appendChild(linha)
        linha.setAttribute("class","linhaTabuada")
        linha.textContent = numString + "*" + i + "= " + num*i
        moldura.appendChild(linhaDiv)
    }
}
document.getElementById("github").addEventListener("click",github)
function github(){
    console.log("aaaaa")
    window.open("https://github.com/mateusrochawastaken")
}