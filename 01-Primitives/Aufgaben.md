# Übungen: JavaScript Primitives

---
## 1. Grundlagen: Primitives erkennen
**Aufgabe:**
Schreibe für jeden der folgenden Werte in einen Kommentar, um welchen primitiven Typ es sich handelt.

```javascript
let a = "Hallo";
let b = 42;
let c = true;
let d;
let e = null;
let f = 3.14;
let g = 123n;
```

---
## 2. String-Methoden anwenden
**Aufgabe:**
Gegeben ist der String `let text = "  JavaScript ist toll!  ";`.
- Entferne die Leerzeichen am Anfang und Ende.
- Wandle den String in Großbuchstaben um.
- Prüfe, ob der String das Wort "toll" enthält.
- Teile den String an den Leerzeichen in ein Array auf.

---
## 3. Number-Methoden und Operatoren
**Aufgabe:**
Gegeben sind die Zahlen `let x = 3.14159;` und `let y = 42;`.
- Runde `x` auf zwei Nachkommastellen und gib das Ergebnis als String aus.
- Wandle `y` in eine Binärzahl (String) um.
- Berechne `x` hoch `y` und gib das Ergebnis aus.

---
## 4. Boolean und Vergleichsoperatoren
**Aufgabe:**
Schreibe Ausdrücke, die `true` oder `false` zurückgeben:
- Prüfe, ob `10` größer als `5` ist.
- Prüfe, ob `"10"` gleich `10` ist (mit `==` und `===`).
- Prüfe, ob `0` ein Falsy-Wert ist.
- Prüfe, ob ein leerer String `""` ein Falsy-Wert ist.

---
## 5. Truthy/Falsy und Typumwandlung
**Aufgabe:**
Schreibe eine Funktion `isTruthy`, die einen Wert entgegennimmt und `true` zurückgibt, wenn der Wert truthy ist, und `false`, wenn er falsy ist.
- Teste die Funktion mit den Werten: `0`, `"Hallo"`, `null`, `undefined`, `NaN`, `[]`, `{}`.

---
## 6. NaN und isNaN
**Aufgabe:**
- Weise einer Variable den Wert `NaN` zu, indem du eine ungültige mathematische Operation durchführst.
- Prüfe mit `isNaN()`, ob der Wert tatsächlich `NaN` ist.
- Erkläre, warum `NaN === NaN` `false` zurückgibt.

---
## 7. Typumwandlung (Type Coercion)
**Aufgabe:**
Wandle die folgenden Werte explizit in den angegebenen Typ um:
- `"123"` zu `Number`
- `42` zu `String`
- `"3.14"` zu `Number` und runde auf eine Nachkommastelle
- `true` zu `Number`

---
## 8. Praktische Anwendung: String-Manipulation
**Aufgabe:**
Schreibe eine Funktion `formatName`, die einen Vor- und Nachnamen als Parameter entgegennimmt und einen formatierten String zurückgibt:
- Der Vorname soll mit Großbuchstaben beginnen, der Rest klein.
- Der Nachname soll komplett in Großbuchstaben umgewandelt werden.
- Beispiel: `formatName("jOhN", "dOe")` → `"John DOE"`

---
## 9. Praktische Anwendung: Number-Check
**Aufgabe:**
Schreibe eine Funktion `isValidNumber`, die prüft, ob ein übergebener Wert eine gültige Zahl ist (nicht `NaN` und nicht `Infinity`).
- Teste die Funktion mit: `42`, `"42"`, `NaN`, `Infinity`, `"Hallo"`, `null`.

---
## 10. Kombinierte Übung: Primitives in der Praxis
**Aufgabe:**
Schreibe eine Funktion `describeValue`, die einen Wert entgegennimmt und eine Beschreibung als String zurückgibt:
- Für `String`: `"Der Wert ist ein String mit der Länge X."`
- Für `Number`: `"Der Wert ist eine Zahl: X."`
- Für `Boolean`: `"Der Wert ist ein Boolean: true/false."`
- Für `undefined` oder `null`: `"Der Wert ist leer."`
- Für `NaN`: `"Der Wert ist keine gültige Zahl."`


