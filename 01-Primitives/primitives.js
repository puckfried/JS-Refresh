// Kurzes Auffrischen der primitiven Datentypen

// Strings

let text = "Hallo Welt"
console.log(text.length)

/*
### Aufgabe 1
Ein Nutzer gibt seinen Namen in ein Formular ein. In der Variable `username = "  aLiCe  "` steckt dieser Wert.  
 - Entferne unnötige Leerzeichen.  
 - Wandle den Namen so um, dass alle Buchstaben klein sind → `"alice"`.  
*/

let username = "  aLiCe  "
username = username.trim() //nimmt den Wert von username, entfernt Leerzeichen und speichert den neuen Wert in username
username = username.toLowerCase() //nimmt Wert, wandelt diesen in Kleinbuchstaben um und 
console.log(username)

// Wie kann ich ersten Buchstaben erhalten
console.log(username[0])

// Kleine Aufgabe: Überprüfe ob in einem String ein @-Zeichen ist
let fakeEmail = "christophmuck@mail.de"
let result = fakeEmail.includes("@")

console.log(result)


// --------------- NUMBER ----------------------

// Verschiedene mathematische Operatoren, hier ein Beispiel mit modulo, weil der oft übersehen wird: 

// Beispiel %-Modulo Operator
const list = ["Montag", "Dienstag", "Mittwoch"]

let index = 0

console.log(list[index%3])
index++
console.log(list[index%3])
index++
console.log(list[index%3])
index++
console.log(list[index%3])


// ------------ Boolean ---------------

// Boolean werden durch Vergleiche erzeugt (oder durch Methoden)

// Benutzt bei Vergleich immer strikten Vergleich
let test =  "3" === 3

console.log(test)

if (true){}



// Undefined

let x;
x = list[5]
console.log(x.toUpperCase())