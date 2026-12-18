document.getElementById("mais").addEventListener("click",addUnidade)
function addUnidade(event) {
    let parent = event.currentTarget.parentNode
    let num = parent.querySelector("input[type=\"text\"]")
    if(num.value === ""){
        num.value = 1
        return
    }
    num.value = Number.parseInt(num.value) + 1
}

document.getElementById("menos").addEventListener("click",removeUnidade)
function removeUnidade(event) {
    let parent = event.currentTarget.parentNode
    let num = parent.querySelector("input[type=\"text\"]")
    let unidades = Number.parseInt(num.value)
    if (unidades != 0) {
        num.value = Number.parseInt(num.value) - 1
    }
}
