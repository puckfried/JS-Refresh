# JavaScript: Promises, `fetch` und async/await

---

## Promises mit async/await

### Was ist async/await?
`async/await` ist eine moderne Syntax, um mit Promises zu arbeiten. Sie macht asynchronen Code lesbarer, indem sie ihn wie synchronen Code aussehen lässt.

- **async**: Markiert eine Funktion als asynchron. Sie gibt immer ein Promise zurück.
- **await**: Wartet auf das Ergebnis eines Promises und gibt es zurück.

### Beispiel: Promise mit async/await
```javascript
async function holeDaten() {
  try {
    const ergebnis = await meinPromise; // Wartet auf das Promise
    console.log(ergebnis);
  } catch (fehler) {
    console.error(fehler);
  }
}
```

---

## `fetch` mit async/await

### GET-Anfrage
```javascript
async function holeDaten() {
  try {
    const antwort = await fetch("https://api.beispiel.de/daten");
    if (!antwort.ok) {
      throw new Error(`HTTP-Fehler: ${antwort.status}`);
    }
    const daten = await antwort.json(); // Parsen der Antwort
    console.log(daten);
  } catch (fehler) {
    console.error("Fehler:", fehler);
  }
}
```

### POST-Anfrage
```javascript
async function sendeDaten() {
  try {
    const antwort = await fetch("https://api.beispiel.de/daten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Max" })
    });
    const daten = await antwort.json();
    console.log(daten);
  } catch (fehler) {
    console.error("Fehler:", fehler);
  }
}
```

### Wichtige Hinweise
- **Fehlerbehandlung**: Immer mit `try/catch` arbeiten, um Fehler abzufangen.
- **HTTP-Status**: Prüfe `antwort.ok`, um Fehler wie 404 oder 500 zu erkennen.
- **Parsen**: Nutze `await antwort.json()` oder `await antwort.text()`, um die Antwort zu verarbeiten.

---
**Übung:**
Schreibe eine asynchrone Funktion, die Daten von [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts/1) abruft und die Antwort in der Konsole ausgibt.
