// Globale Variablen
const load =  document.getElementById("btn-laden")
const filter = document.getElementById("btn-filter")

const main = document.querySelector("main")

let data = []


// Funktionen
async function loadData(){
    const res       = await fetch("https://jsonplaceholder.typicode.com/posts");
    const result    = await res.json();
    // result.forEach( el => data.push(el)   );
    data = [...result];
    renderData()
}


function renderData(){
    main.textContent = ""
    data.forEach( obj => {
        console.log(obj.title)
        // Elemente erzeugen
        const div = document.createElement("div")
        const h2 = document.createElement("h2")
        const p = document.createElement("p")

        // Inhalt in Elemente einfügen
        h2.textContent  = obj.title
        p.textContent   = obj.body

        // In Seite einhängen
        div.append(h2, p)
        main.append(div)
    })
}

function filterData(){
    // erzeugt einen neuen Array mit userId 1
    const filterData = data.filter(obj => obj.userId === 1)
    data = [...filterData]
    renderData()
}





// Event Listener
load.addEventListener("click",loadData)
filter.addEventListener("click",filterData )
