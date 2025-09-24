# JavaScript Arrays Spickzettel


Ein paar zusätzliche Infos zu Arrays, [hier ist unser Live-Coding](./live.js) 

---

## Navigation

- [Was ist ein Array?](#was-ist-ein-array)
- [1. Erstellen eines Arrays](#1-erstellen-eines-arrays)
- [2. Arrays durchlaufen](#2-arrays-durchlaufen)
- [3. Grundlegende Array-Methoden](#3-grundlegende-array-methoden)
  - [Elemente hinzufügen](#elemente-hinzufügen)
  - [Elemente entfernen](#elemente-entfernen)
  - [Elemente finden](#elemente-finden)
  - [Teilmenge erhalten](#teilmenge-erhalten)
  - [Elemente entfernen und ersetzen](#elemente-entfernen-und-ersetzen)
  - [Umwandlung in String](#umwandlung-in-string)
  - [Sortieren](#sortieren)
- [4. Methoden für Fortgeschrittene](#4-methoden-für-fortgeschrittene)
- [5. Erweiterte Methoden](#5-erweiterte-methoden)
- [Schnellreferenz für Methoden und Rückgabewerte](#schnellreferenz-für-methoden-und-rückgabewerte)

---

## **Was ist ein Array?**
Ein Array ist ein Datentyp in JavaScript, der mehrere Werte speichern kann. Diese Werte, sogenannte Elemente, sind ab `0` indiziert.

---

## **1. Erstellen eines Arrays**

### **Grundlegende Erstellung**
- Mit eckigen Klammern (empfohlen):
  ```javascript
  let fruits = ["Apfel", "Banane", "Kirsche"];
  ```

- Mit dem `Array`-Konstruktor:
  ```javascript
  let numbers = new Array(1, 2, 3);
  ```

---

### **Spread-Operator**
Der Spread-Operator (`...`) ermöglicht es, Arrays zu kopieren oder zu kombinieren.

- **Array kopieren:**
  ```javascript
  let copiedFruits = [...fruits]; // ["Apfel", "Banane", "Kirsche"]
  ```

- **Arrays kombinieren:**
  ```javascript
  let moreFruits = ["Orange", "Ananas"];
  let allFruits = [...fruits, ...moreFruits];
  // ["Apfel", "Banane", "Kirsche", "Orange", "Ananas"]
  ```

---

### **Destructuring**
Mit Destructuring kann man Elemente einfach aus einem Array entnehmen.

- **Werte extrahieren:**
  ```javascript
  let [firstFruit, secondFruit] = fruits;
  console.log(firstFruit); // "Apfel"
  console.log(secondFruit); // "Banane"
  ```

---

## **2. Arrays durchlaufen**
Durch Schleifen können alle Elemente eines Arrays verarbeitet werden.

### **For-Schleife**
```javascript
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

### **For...of-Schleife**
```javascript
for (let fruit of fruits) {
  console.log(fruit);
}
```

### **forEach()-Methode**
```javascript
fruits.forEach((fruit) => console.log(fruit));
```

---

## **3. Grundlegende Array-Methoden**

### **Elemente hinzufügen**
- **`push()`**: Fügt Elemente am Ende hinzu.
- **`unshift()`**: Fügt Elemente am Anfang hinzu.

### **Elemente entfernen**
- **`pop()`**: Entfernt das letzte Element.
- **`shift()`**: Entfernt das erste Element.

### **Elemente finden**
- **`indexOf()`**: Liefert den ersten Index oder `-1`.
- **`includes()`**: Prüft, ob ein Element existiert.

### **Teilmenge erhalten**
- **`slice()`**: Erstellt eine Teilliste.

### **Elemente entfernen und ersetzen**
- **`splice()`**: Entfernt/ersetzt Elemente.

### **Umwandlung in String**
- **`join()`**: Verbindet Elemente zu einem String.

### **Sortieren**
- **`sort()`**: Sortiert Elemente alphabetisch.  
  > Für Zahlen oder benutzerdefinierte Logik siehe „Erweiterte Methoden“.

---

## **4. Methoden für Fortgeschrittene**

### **Arrays transformieren**
- **`map()`**: Erstellt ein neues Array, indem jedes Element transformiert wird.
- **`filter()`**: Gibt Elemente zurück, die einen Test bestehen.

---

## **5. Erweiterte Methoden**

### **Sortieren mit eigener Logik**
Mit einer Vergleichsfunktion kann man Arrays benutzerdefiniert sortieren.

### **Arrays reduzieren**
- **`reduce()`**: Führt Werte auf einen einzelnen zurück (z. B. Summe, Maximum).

---

## **Schnellreferenz für Methoden und Rückgabewerte**

| **Methode**      | **Aktion**                      | **Rückgabewert**                          |
|-------------------|---------------------------------|-------------------------------------------|
| `push()`         | Am Ende hinzufügen              | Neue Länge (Zahl)                         |
| `pop()`          | Vom Ende entfernen              | Entferntes Element                        |
| `unshift()`      | Am Anfang hinzufügen            | Neue Länge (Zahl)                         |
| `shift()`        | Vom Anfang entfernen            | Entferntes Element                        |
| `indexOf()`      | Index eines Werts finden        | Index oder `-1`                           |
| `includes()`     | Auf Vorhandensein prüfen        | `true` oder `false`                       |
| `slice()`        | Teil des Arrays holen           | Neues Teil-Array                          |
| `splice()`       | Elemente entfernen/ersetzen     | Entfernte Elemente                        |
| `join()`         | In String umwandeln             | String                                    |
| `sort()`         | Alphabetisch sortieren          | Sortiertes Array                          |
| `map()`          | Elemente transformieren         | Neues Array                               |
| `filter()`       | Elemente filtern                | Neues Array                               |
| `reduce()`       | Werte kombinieren               | Einzelwert (z. B. Zahl)                   |

---
