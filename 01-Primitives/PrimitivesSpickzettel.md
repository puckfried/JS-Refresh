# JavaScript Primitives Spickzettel

- [schaut auch gerne in das LiveCoding](./primitives.js)
- [hier gibt es passende kleine Aufgaben](./Aufgaben.md)

## 1. Was sind Primitives?
Primitives sind **unveränderliche** (immutable) Datentypen in JavaScript. Dazu gehören:
- **String**: Textdaten.
- **Number**: Numerische Werte (einschließlich `Infinity` und `NaN`).
- **Boolean**: Logische Werte (`true` oder `false`).
- **undefined**: Eine Variable, die deklariert, aber nicht zugewiesen wurde.
- **null**: Repräsentiert ausdrücklich „kein Wert“.
- **BigInt**: Ganze Zahlen, die größer sind als das Limit des `Number`-Typs.
- **Symbol**: Ein eindeutiger und unveränderlicher Wert, oft als Objekt-Property-Bezeichner verwendet.

> **Hinweis**: Für euch ist das Verständnis von `Symbol` aktuell nicht wichtig, da es eher in fortgeschrittenen Konzepten genutzt wird. 


---

## 2. String

- **Definition**: Repräsentiert Text.
- **Syntax**: Kann `'einfach'`, `"doppelt"` oder `` Backticks (Template Literals) verwenden.

### Eigenschaften
| Eigenschaft  | Beschreibung                   | Beispiel                           |
|--------------|--------------------------------|-----------------------------------|
| `.length`    | Gibt die Länge eines Strings zurück | `"Hallo".length` → `5`           |


### kleine Auswahl an Methoden
| Methode                  | Beschreibung                          | Rückgabewert                | Beispiel                                |
|---------------------------|--------------------------------------|-----------------------------|----------------------------------------|
| `.toLowerCase()`         | Wandelt in Kleinbuchstaben um         | Neuer String                | `"Hallo".toLowerCase()` → `"hallo"`    |
| `.toUpperCase()`         | Wandelt in Großbuchstaben um          | Neuer String                | `"Hallo".toUpperCase()` → `"HALLO"`    |
| `.trim()`                | Entfernt Leerzeichen an beiden Enden  | Neuer String                | `"  hallo  ".trim()` → `"hallo"`       |
| `.includes()`            | Prüft auf Vorhandensein (Teil-)Strings| Boolean                     | `"hallo".includes("lo")` → `true`      |
| `.split(separator)`      | Teilt String in ein Array             | Array von Substrings        | `"a,b,c".split(",")` → `["a","b","c"]` |

[für mehr schaut bitte bei MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)


### Operatoren
- **`+`**: Verkettung (`"Hallo " + "Welt"` → `"Hallo Welt!"`).


---

## 3. Number

- **Definition**: Repräsentiert numerische Daten (Ganzzahlen und Fließkommazahlen).
- **Spezialwerte**: `Infinity`, `-Infinity`, `NaN`.

### Operatoren
- Arithmetik: `+`, `-`, `*`, `/`, `%`, `**` (Exponentiation).

### Methoden
| Methode                  | Beschreibung                          | Rückgabewert                | Beispiel                                  |
|---------------------------|--------------------------------------|-----------------------------|------------------------------------------|
| `.toFixed(d)`            | Formatiert Zahl mit `d` Nachkommastellen | String                      | `(3.14159).toFixed(2)` → `"3.14"`        |
| `.toString([radix])`     | Konvertiert Zahl zu String (optional in anderem Zahlensystem) | String | `(42).toString(2)` → `"101010"` (binär) |
| `Number(value)`          | Wandelt Wert in Zahl um               | Number                      | `Number("42")` → `42`                    |

> **Tipp**: Mit `toString(radix)` kann das Zahlensystem geändert werden (z. B. Basis 2 für Binär, Basis 16 für Hexadezimal).

---

## 4. Boolean
 **Definition**: Logischer Typ mit den Werten `true` oder `false`.
 - **Erzeugt durch**:
  - **Vergleichsoperatoren**: `<`, `>`, `<=`, `>=`, `==`, `===`, `!=`, `!==`.
  - **durch logischen Operator**: `!`



### Anwendungsfälle
- Kontrollfluss (`if`, `while`, `? :`).
- Truthy/Falsy-Auswertung.

---

## 5. undefined

- **Definition**: Eine Variable, die deklariert, aber nicht zugewiesen wurde.
- **Häufige Fälle**:
  - Nicht initialisierte Variablen: `let x; // undefined`.
  - Nicht existierende Objekt-Properties: `obj.keyThatDoesNotExist // undefined`.
- hat keine eigenen Methoden, daher oft Ursache für:
`Cannot read properties of undefined (reading 'toUpperCase')`

---

## 6. null

- **Definition**: Repräsentiert die beabsichtigte Abwesenheit eines Wertes.
- **Wichtiger Unterschied**: Im Gegensatz zu `undefined` muss es explizit zugewiesen werden.


## 7. NaN (Not-a-Number)

- **Definition**: Ein spezieller numerischer Wert, der eine ungültige oder nicht darstellbare Zahl repräsentiert.
- **Typ**: `Number`.
- **Beispiele**:
  ```javascript
  Number("Hallo"); // NaN
  0 / 0; // NaN
  ```

- **Wichtige Hinweise**:
  - `NaN` ist der einzige Wert in JavaScript, der **nicht gleich sich selbst** ist:
    ```javascript
    console.log(NaN === NaN); // false
    ```
  - Zum Prüfen `isNaN()` verwenden:
    ```javascript
    console.log(isNaN(NaN)); // true
    ```

---

## 8. Typumwandlung (Type Coercion)
Primitives können automatisch oder explizit in andere Typen umgewandelt werden.

### Zu Number
| Methode            | Beispiel                  | Ergebnis |
|--------------------|--------------------------|----------|
| `Number(value)`    | `Number("42")`           | `42`     |
| Unäres `+`         | `+"42"`                  | `42`     |
| `parseInt(value)`  | `parseInt("42", 10)`     | `42`     |

### Zu String
| Methode                 | Beispiel              | Ergebnis |
|--------------------------|-----------------------|----------|
| `.toString()`            | `(42).toString()`     | `"42"`   |
| String-Verkettung        | `42 + ""`             | `"42"`   |

---

## 9. Truthy und Falsy Werte
- **Truthy**: Jeder Wert außer den folgenden Falsy-Werten.
- **Falsy-Werte**:
  - `false`
  - `0`, `-0`
  - `""` (leerer String)
  - `null`
  - `undefined`
  - `NaN`

```javascript
console.log(Boolean(0)); // false
console.log(Boolean("Hallo")); // true
```

---