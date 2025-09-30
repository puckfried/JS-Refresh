# JavaScript: Promises und `fetch`

---

## Promises

### Was ist ein Promise?
Ein **Promise** ist ein Objekt, das eine asynchrone Operation repräsentiert und ihren Abschluss (oder Fehlschlag) darstellt. Es hat drei Zustände:
- **Pending**: Die Operation läuft noch.
- **Fulfilled**: Die Operation war erfolgreich.
- **Rejected**: Die Operation ist fehlgeschlagen.

### Syntax
```javascript
const meinPromise = new Promise((resolve, reject) => {
  // Asynchrone Operation (z. B. API-Aufruf)
  if (/* Operation erfolgreich */) {
    resolve("Ergebnis"); // Promise wird erfüllt
  } else {
    reject("Fehler"); // Promise wird abgelehnt
  }
});

meinPromise
  .then((ergebnis) => {
    console.log(ergebnis); // Erfolgreiches Ergebnis
  })
  .catch((fehler) => {
    console.error(fehler); // Fehlerbehandlung
  });
```

### Wann verwendet man Promises?
- Für asynchrone Vorgänge wie API-Aufrufe, Dateioperationen oder Timer.
- Um "Callback-Hell" zu vermeiden und Code lesbarer zu gestalten.

---

## `fetch`

### Was macht `fetch`?
`fetch` ist eine moderne API, um **HTTP-Anfragen** an einen Server zu senden. Sie gibt ein Promise zurück, das die Antwort des Servers repräsentiert.

### Syntax
```javascript
fetch("https://api.beispiel.de/daten")
  .then((antwort) => {
    if (!antwort.ok) {
      throw new Error("Netzwerkfehler");
    }
    return antwort.json(); // Parsen der Antwort als JSON
  })
  .then((daten) => {
    console.log(daten); // Verarbeiten der Daten
  })
  .catch((fehler) => {
    console.error("Fehler:", fehler);
  });
```

### Wichtige Hinweise
- `fetch` verwendet standardmäßig **GET**-Anfragen.
- Die Antwort muss manuell geprüft (`antwort.ok`) und geparst werden (z. B. mit `.json()` oder `.text()`).
- `fetch` wirft **keine Fehler** für HTTP-Statuscodes wie 404 oder 500. Diese müssen im `.then()` geprüft werden.

### Beispiel: POST-Anfrage
```javascript
fetch("https://api.beispiel.de/daten", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Max" })
})
  .then(antwort => antwort.json())
  .then(daten => console.log(daten))
  .catch(fehler => console.error(fehler));
```

### Async/Await (Alternative zu `.then()`)
```javascript
async function holeDaten() {
  try {
    const antwort = await fetch("https://api.beispiel.de/daten");
    const daten = await antwort.json();
    console.log(daten);
  } catch (fehler) {
    console.error(fehler);
  }
}
```

---
**Übung:**
Rufe eine öffentliche API (z. B. [JSONPlaceholder](https://jsonplaceholder.typicode.com/)) mit `fetch` auf und verarbeite die Antwort.
