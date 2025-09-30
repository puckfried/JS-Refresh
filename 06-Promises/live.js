// Was ist ein Promise - Platzhalter für ein späteres Ergebnis (muss noch aufgelöst werden)
// Async Funktinoen geben immer ein Promise zurück
async function gibPromise(){
    return 1+1
}

const result = gibPromise()
console.log(result);


// Wie löse ich das Promise auf
// 1. Variante mit .then()
result.then( (ergebnis) => {
    // Aufgelöstes Promise befindet sich hier drin
    console.log(ergebnis)
})


// 2. Variante -> await, moderner und einfacher zu handeln
let ergebnis = await result
console.log(ergebnis);



// ******************* FETCH ***************************
async function getWeather(){
    const res       = await fetch("https://api.christophmuck.de/wetter?ort=frankfurt")
    const result    = await res.json()  
    console.log(result)
    // Stellt nur die aktuelle Temperatur dar in der Konsole (tempMax)
    console.log(result.aktuell.tempMax)
}

// 2. Beispiel mit JSON Placeholder posts -> https://jsonplaceholder.typicode.com/posts
async function getPosts(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    const result = await res.json()
    console.log(result.length);
    // Filtert den Array result nach der userid, es soll nur userId 1 angezeigt werden
    const filtered = result.filter((el) => el.userId === 4 )
    console.log(filtered);
    
}


// getWeather()
getPosts()














