const todos = [
  { id: 1, text: "Einkaufen", completed: false },
  { id: 2, text: "JavaScript üben", completed: true },
  { id: 3, text: "Spazieren gehen", completed: false }
];

const button = document.getElementById("Add")


// Funktion die ToDo Array darstellt
function renderToDos(){
    // Liste selektieren und löschen
    const ul = document.querySelector("ul")
    ul.textContent = ""

    // Alle Elemente aus todos einfügen
    // forEach()-Methode geht durch Array (gibt nix zurück)
   todos.forEach( (e) => {
        const li = document.createElement("li")
        li.textContent = e.text
        ul.appendChild(li) 
    })
}


// Neues Element hinzufügen: Neues Objekt mit Wert aus input Feld bauen, Objekt in todos Array pushen und renderFunktion neu starten
function addElement(){
    // Input Feld holen
    const input = document.querySelector("input") 
    
    // Objekt erstellen
    const newToDo = {
        id: todos.length+1,
        text: input.value,
        completed: false
    }
    // Objekt in Array pushen
    todos.push(newToDo)

    // ToDos neu darstellen
    renderToDos()

}


button.addEventListener("click", addElement)


// Beim ersten Start werden Element aus Array gerendert
renderToDos()


