// Zahl oder String überprüfen und umwandeln
console.log("********* Von String zu Zahl **********")
const inputString = "42"
console.log(typeof inputString); // "string"
const number = Number(inputString); //String in Zahl umwandeln
console.log(typeof number); // "number"



// If-Else
// If wird nur ausgewertet, wenn die Bedingung wahr ist, else wenn sie falsch ist

// Beispiel 1
const userInput = "hallo"; // kommt als String
const price = Number(userInput); //hallo kann nicht in Zahl umgewwandelt werden, wird NaN 

if (isNaN(price)) {
  console.log("Ungültige Eingabe");
} else {
  console.log("Preis gültig:", price.toFixed(2) + " €");
}

// Beispiel 2
const user = {role: "admin"} //user isr ein Objekt, schauen wir uns nochmal später an
if (user.role === "admin"){
    console.log("Zugang erlaubt")
} else {
    console.log("Kein Zutritt")
}


console.log("********* Truthy/Falsy Werte **********")
// Jeder Wert kann zu einem wahr oder falsch ausgewertet werden, z.B. ist die 0 - falsch oder jeder beliebige Text wahr. Schaut in das Dokument von gestern, dort findet ihr eine Liste der Werte
if ("text"){ 
    console.log("Stimmt")
}
else{ 
    console.log("stimmt nicht") }



console.log("********* Ternary Operator **********")
// Statement gibt keine Werte zurück, z.B. if ... else oder for-Schleife
// Expression gibt Werte zurück
// Es gibt Situationen in denen ihr keine Statements verwenden könnt, z.B. in einer console.log oder in einem return (siehe React Beispiel)

let isLoggedIn = true
console.log(isLoggedIn ? "Du bist eingeloggt" : "Kein Zutritt")

 