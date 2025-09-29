// ************************* Map-Beispiele Phones***************************

const phones = [
    { brand: 'Apple',    model: 'iPhone 12',     priceInCents: 79999 },
    { brand: 'Apple',    model: 'iPhone 12 Pro', priceInCents: 99999 },
    { brand: 'Samsung',  model: 'Galaxy S21',    priceInCents: 99900 },
    { brand: 'Google',   model: 'Pixel 5',       priceInCents: 69920 },
    { brand: 'OnePlus',  model: '8T',            priceInCents: 74900 },
    { brand: 'Apple',    model: 'iPhone SE',     priceInCents: 39950 },
    { brand: 'Motorola', model: 'G Power',       priceInCents: 24999 },
    { brand: 'Samsung',  model: 'Galaxy A71',    priceInCents: 59950 },
]
// 1. Einen neuen Array nur mit den Modellen  ["iPhone12", "iPhone12 Pro"]
// Variante 1 Arrow Funktion
const modelle = phones.map( (el) => el.model  )

// Variante 2 Funktionsdeklaration
function findModelle(el){
    return el.model
}
const modelle2 = phones.map( findModelle )


// 2. Neuen Array nur mit den Preisen
const preise = phones.map( (el) => el.priceInCents/100 + "€" )
// console.log(preise)

// 3a) Eine Liste an Objekten mit brand und model
const brandsAndModels = phones.map( (objekt) => {return {marke: objekt.brand, modell: objekt.model}  } )
// console.log(brandsAndModels)

// 3b) Als Funktionsdeklaration
function brandsModellFunc(objekt){
    return {
        marke: objekt.brand,
        modell: objekt.model
    }
}

const brandsAndModels2 = phones.map( brandsModellFunc )
// console.log(brandsAndModels2)



// ********************* Map-Beispiele Städte ***********************

const cities = [
    { name: "New York", population: 8419600, country: "USA", landmarks: ["Statue of Liberty", "Central Park"] },
    { name: "Paris", population: 2148300, country: "France", landmarks: ["Eiffel Tower", "Louvre Museum"] },
    { name: "Tokyo", population: 13929286, country: "Japan", landmarks: ["Tokyo Tower", "Shibuya Crossing"] },
    { name: "Berlin", population: 3769000, country: "Germany", landmarks: ["Brandenburg Gate", "Berlin Wall"] },
    { name: "Sydney", population: 5312163, country: "Australia", landmarks: ["Sydney Opera House", "Harbour Bridge"] }
  ];


// Erzeugt neuen Array der nur die Länder enthält, einfache arrow Funktion in map
const countries = cities.map( (m) => m.country )
console.log(countries)

// Erzeugt neuen Array mit {name: ... , country: ...}
const nameAndCountry = cities.map( (el) => ({name: el.name, country: el.country }) )

// Spread Operator in Objekten, erstellt eine Kopie des Objekts (Inhalt)
const user = {name: "Christoph", age: 42, city: "Berlin"}
const userCopy = { ...user, city: "Hamburg" } //einzelne WErte können überschrieben werden


// userCopy ist gleiche wie das, nur kürzer:
const userCopy2 = {
    name: user.name, age: user.age, city: "Hamburg"
}
console.log(userCopy)


// Eine Veränderung im Objekt mit Spread Operator (bei unserem cities-Array) {name: ..., country: ..., population: ... , landmarks: Anzahl landmarks} -> 
const citiesChanged = cities.map( el => ( {...el, landmarks: el.landmarks.length }   ))
console.log(citiesChanged)





// ****************************  FILTER  *****************************
// erzeugt euch einen neuen Array, dessen Länge aber kürzer sein kann, als die des Ausgangsarrays



const apple = phones.filter( (el) => el.brand === "Apple"  )
console.log(apple)

// Zeigt alle Telefone an, die günstiger als 70000 sind
const günstiger = phones.filter ( (el) => el.priceInCents < 70000)


// Nur die Stadt zurückgeben mit dem passenden Landmark - includes()
const stadt = cities.filter( (el) => el.landmarks.includes("Eiffel Tower") )
console.log(stadt)



// ******************* Kombination aus filter und map **********************************

// sucht alle Städt die größer als 5000000 Einwohner sind und erzeugt einen Array der nur Stadt und Land enthält
    const filterMapStadt = cities
        .filter( el => el.population > 5000000)
        .map(el => ({name: el.name, country: el.country}))


    