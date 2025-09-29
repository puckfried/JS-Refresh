// **************** Allgemein zu Funktionen ****************

// Deklaration
function machWas( name ){
    let greet = "Hallo " + name
    return greet
}

let result = machWas( "Levio" )   
console.log( result )

// Funktionen sind Code, den ihr später nutzen könnt
function addition(a,b){
    return a+b   
}

// Kleine Übung: Wie kann ich eine Funktion schreiben, die Wörter umwandelt in Kleinbuchtaben
function allesKlein(wort){
    return wort.toLowerCase()
}
let klein = allesKlein("ChRiStoph")
console.log(klein)



// ************** 3 Arten von Funktionen ******************

// Funktionsdeklaration, weit verbreitet, siehe oben
function name(){
}

// Arrow Funktion
const begruessung = (name) => { return "Hallo " + name }
result = begruessung("Sandra")

// Erzeugt eine Arrow Funktion die 2 Zahlen addiert, wenn nur etwas zurückgegeben wird, kann return und {} weglassen
const additionArrow = (a,b) => {return a+b}

// Funktionsausdruck
// schaut einfach in den Spickzettel zu Funktionen, größte Unterschied zu Arrow Funktion ist this



// ********************* CALLBACKs **************************

// Callback sind Funktionen die an andere Funktionen als Argumente übergeben werden
function addToCart(produkt, showMessage){
   
    console.log(produkt + " wurde zu cart hinzugefügt")

    showMessage()
}

addToCart("Apfel", () => {console.log("Ich bin die Funktion in der Funktion")})


// Wann brauch ich das eigentlich??? Z.B für map und filter

const users = [1,2,4,5]
console.log( users.filter( (el) => el<4    ) )


// ************************** Map ****************************
// durchläuft den Array und gibt euch einen gleich langen Array zurück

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

// Variante mit for Schleife
const nachrichten = []
for(let i=0; i<messages.length;i++ ){
  nachrichten.push(  messages[i].content  )  
}
console.log(nachrichten)

// Variante map mit Arrow-Funktion
const nachrichtenMitMap = messages.map( (e) => { return {content: e.content, date: e.date} } )
console.log(nachrichtenMitMap)



// map Variante mit Funktionsdeklaration
function nachrichtUndDatum(e){
    const result = { 
        nachricht: e.content,
        datum: e.date
    }

    return result
}

const nachrichtmitDate = messages.map( nachrichtUndDatum  )
console.log(nachrichtmitDate)