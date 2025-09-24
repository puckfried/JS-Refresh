// *****************  OBJEKTE (allgemein) ********************

// Beispielobjekt
const user1 = {
    name: "Christoph",
    age: 42,
    city: "Berlin"
}

// WICHTIG! Objekte werden als Referenzen gespeichert (Adressen), daher funktioniert kopieren so nicht:
const user2 = user1 //hier wird nur die Adresse kopiert
user1.name = "Mandy"
console.log(user2) //Hier wird auch Mandy angezeigt, da user2 auf user1 verweist



// ***************  ARRAYS ********************

// Arrays sind eine besondere Art von Objekten, können über Index angesprochen werden)
const users = ["Christoph", "Levio", "Sandra", "Benjamin"]
console.log( users[1])



// **************** SCHLEIFEN ******************
// verschiedene Arten, für die Arbeit mit Arrays for Schleife wichtig
// In for Schliefe, wird bei jedem Durchgang ein Index um 1 erhöht, der wird zugleich für Array-Zugriff genutzt

// Beispiel 1 einfacher Durchlauf mit console
for (let i=0; i < users.length ;i++){
    console.log( users[i] )
}

// Beispiel 2 (Zahlen in Array addieren) 
const zahlen = [1,2,3,4,5,10]
let summe = 0

for (let i=0; i<zahlen.length; i++){
 summe += zahlen[i]
}
console.log(summe)

// Beispiel 3 - Komplexerer Array mit Objekten 
const messages = [
    {
        content: "Hallo, wie geht's?",
        date: "2025-09-24T10:00:00",
        unread: true
    },
    {
        content: "Hast du Zeit für ein Meeting?",
        date: "2025-09-24T11:30:00",
        unread: false
    },
    {
        content: "Erinnerung: Meeting um 14 Uhr",
        date: "2025-09-24T13:45:00",
        unread: true
    },
    {
        content: "Projekt-Update",
        date: "2025-09-24T09:15:00",
        unread: false
    },
    {
        content: "Bitte um Rückmeldung",
        date: "2025-09-24T08:20:00",
        unread: true
    }
];

// Kleine Übung
/* Bis 14:53 probiert zu zählen, wie viele Nachrichten ungelesen sind, dafür braucht ihr:
- einen Zähler
- for Schleife
- If-Statement
*/

let ungeleseneNachrichten = 0
for (let i = 0; i<messages.length; i++){
    
    if (messages[i].unread){
        // Wenn Nachrichten ungelesen sind: 
        ungeleseneNachrichten++
    }

}
console.log(ungeleseneNachrichten)


// 2 wichtige Array Methoden (hinzufügen und herauslöschen aus Array)
const wochentage = ["Montag", "Dienstag", "Mittwoch"]

// Push fügt Element ans Ende an
wochentage.push("Donnerstag")
console.log(wochentage)

// Pop entfernt das letzte Element 
wochentage.pop()
console.log(wochentage)


// Kombination aus den Varianten oben
// Aufgabe: Erstelle einen neuen Array aus den ungelesenen Nachrichten
// Vorgehen: zuerst leerer Array, dann messages durchlaufen, wenn Nachricht ungelesen in leeren Array schieben (push)

const neueNachrichten = []

for (let i=0; i<messages.length; i++){
    if (messages[i].unread){                         
        neueNachrichten.push(messages[i])     //aktuelle Nachricht (ungelesen) in neuNachrichten schieben
    }
}




// Abschlussbeispiel: Wiederholung Array + Schleife
const userList = [
    {
        name: "Christoph",
        age: 42
    },
    {
        name: "Gerd",
        age: 12
    }
]

const neuerUser = {
    name: "Hilde",
    age: 23
}
users2.push(neuerUser) //schiebt neuen User in users Array


// Aufgabe: Nach einem user mit Namen Gerd suchen und das Alter ausgeben
for (let i=0; i<users2.length; i++){

    if (users2[i].name === "Gerd"){
        console.log("Gefunden: " + users2[i].age + " Jahre alt")
    }
}
