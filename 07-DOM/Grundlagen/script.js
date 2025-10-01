// Elemente selektieren
const container = document.querySelector(".container")

// Element erstellen -> document.createElement()
const div = document.createElement("div")

// Element an anderes Element "anhängen"
container.appendChild(div)


// Event Listener auf Button
const button = document.getElementById("Add")

// Span selektieren
const span = document.querySelector("span")


// 2 Arten Funktionen zu übergeben
function createBox(){
    const div = document.createElement("div")
    container.appendChild(div)
}

button.addEventListener("click", createBox)
span.addEventListener("click", createBox)


// button.addEventListener("click", ()=> {
//    const div = document.createElement("div")
//    container.appendChild(div)
// } )


// Super kurze Schreibweise, selektieren und event listener in einer Zeile
document.getElementById("Del").addEventListener("click",() => {
    container.textContent = ""
})