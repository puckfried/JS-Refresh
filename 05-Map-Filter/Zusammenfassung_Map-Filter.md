# JavaScript Grundlagen: `map` und `filter`

## Einführung
`map` und `filter` sind zwei wichtige Array-Methoden in JavaScript, die häufig verwendet werden, um Daten zu transformieren oder zu filtern.

---

## `map`

### Was macht `map`?
Die `map`-Methode erstellt ein **neues Array**, indem sie eine Funktion auf jedes Element des ursprünglichen Arrays anwendet. Das ursprüngliche Array bleibt unverändert. Der neue Array hat die **gleiche Länge** wie der Ausgangsarray.

### Syntax
```javascript
const neuesArray = altesArray.map((element, index, array) => {
  // Rückgabewert für das neue Array
});
```

### Beispiel
Angenommen, wir haben ein Array mit Zahlen und möchten jede Zahl verdoppeln:

```javascript
const zahlen = [1, 2, 3, 4];
const verdoppelt = zahlen.map(nummer => nummer * 2);
// Ergebnis: [2, 4, 6, 8]
```

### Wann verwendet man `map`?
- Wenn du jedes Element eines Arrays transformieren möchtest (z. B. Berechnungen, Formatierungen).
- Wenn du ein neues Array mit den transformierten Werten brauchst.

---

## `filter`

### Was macht `filter`?
Die `filter`-Methode erstellt ein **neues Array** mit allen Elementen, die einen bestimmten Test bestehen. Das ursprüngliche Array bleibt unverändert. Der neue Array **kann kürzer sein**.

### Syntax
```javascript
const gefiltertesArray = altesArray.filter((element, index, array) => {
  // Bedingung, die erfüllt sein muss
});
```

### Beispiel
Angenommen, wir haben ein Array mit Zahlen und möchten nur die geraden Zahlen behalten:

```javascript
const zahlen = [1, 2, 3, 4];
const geradeZahlen = zahlen.filter(nummer => nummer % 2 === 0);
// Ergebnis: [2, 4]
```

### Wann verwendet man `filter`?
- Wenn du nur bestimmte Elemente aus einem Array behalten möchtest (z. B. nach Bedingungen filtern).
- Wenn du ein neues Array mit den gefilterten Werten brauchst.

---

## Wichtige Hinweise
- Beide Methoden **verändern nicht das ursprüngliche Array**.
- Beide Methoden geben ein **neues Array** zurück.
- Die Rückgabefunktion von `map` sollte einen Wert zurückgeben, die von `filter` einen Boolean (`true` oder `false`).

---

## Übung
Probiere es selbst aus! Schreibe eine `map`- und eine `filter`-Funktion für ein Array mit Objekten, z. B.:

```javascript
const personen = [
  { name: "Anna", alter: 25 },
  { name: "Ben", alter: 17 },
  { name: "Clara", alter: 30 }
];

// 1. Erstelle ein Array mit den Namen aller Personen.
const namen = personen.map(person => person.name);

// 2. Filtere alle Personen, die älter als 18 sind.
const volljaehrig = personen.filter(person => person.alter >= 18);
```

---
Fragen? Gerne im Kurs besprechen!
