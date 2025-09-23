# JavaScript Basics – Cheat Sheet (if/else, statements, expressions)


## 1. Statements vs. Expressions
**Anwendung:** Verstehen, welche Konstrukte Werte liefern und welche nur Anweisungen ausführen.  

- **Statements**: Anweisungen, die etwas ausführen, aber keinen Wert zurückgeben.  
  ```js
  let x = 5;
  if (x > 3) {
    console.log("Größer als 3");
  }
  ```

- **Expressions**: Ergeben immer einen Wert.  
  ```js
  2 + 2           // 4
  x > 3           // true oder false
  "Hi".toUpperCase()  // "HI"
  ```

- **Praxis-Unterschied**: Statements können nicht direkt in Zuweisungen oder Ausdrücken genutzt werden, Expressions schon.  
  ```js
  // geht nicht
  let gehtNicht = if (x > 10) { "groß" } else { "klein" };

  // geht, da Expression - siehe weiter unten zu ternary operator
  const result = x > 10 ? "groß" : "klein";
  ```

---

## 2. If / Else – Entscheidungen treffen
**Anwendung:** Zum Ausführen von Code je nach Bedingung, z. B. Zugriffskontrolle oder UI-Anzeige.  

```js
const isLoggedIn = true;

if (isLoggedIn) {
  console.log("Zeige Dashboard");
} else {
  console.log("Zeige Login-Formular");
}
```

Backend-Beispiel:
```js
if (user.role === "admin") {
  console.log("Zugang erlaubt");
} else {
  console.log("Kein Zugriff");
}
```

---

## 3. Ternary Operator – Kurzform von if/else
**Anwendung:** Praktisch für kurze, inline Entscheidungen, da er einen Wert zurückgibt (Expression). Wird oft in React verwendet, [siehe das kleine Beispiel hier](./ReactBeispiel.jsx) 

- **Syntax**  
  ```js
  condition ? valueIfTrue : valueIfFalse
  ```

- **Beispiel**  
  ```js
  const age = 20;
  const status = age >= 18 ? "Erwachsen" : "Kind";
  console.log(status); // "Erwachsen"
  ```

- **Typische Anwendungsfälle**
  1. Kompakte Zuweisungen  
     ```js
     const discount = customer.isMember ? 0.1 : 0;
     ```
  2. Kurze Bedingung im Funktionsaufruf  
     ```js
     console.log(isLoggedIn ? "Willkommen zurück!" : "Bitte einloggen.");
     ```
  3. Inline-Rendering in UIs (z. B. React)  

- **Grenzen**: Für komplexe Logik lieber `if/else` verwenden.  


---