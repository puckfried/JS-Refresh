# JavaScript: DOM-Selektion & Manipulation

## Selektion von Elementen

| Methode | Beschreibung | Beispiel |
|---------|--------------|----------|
| `document.getElementById()` | Selektiert ein Element nach ID | `document.getElementById("meinId")` |
| `document.querySelector()` | Selektiert das **erste** passende Element (CSS-Selektor) | `document.querySelector(".meineKlasse")` |
| `document.querySelectorAll()` | Selektiert **alle** passenden Elemente (NodeList) | `document.querySelectorAll("div.meineKlasse")` |
| `document.getElementsByClassName()` | Selektiert Elemente nach Klasse (HTMLCollection) | `document.getElementsByClassName("meineKlasse")` |
| `document.getElementsByTagName()` | Selektiert Elemente nach Tag (HTMLCollection) | `document.getElementsByTagName("p")` |

---

## Manipulation von Elementen

### Inhalte ändern
| Eigenschaft | Beschreibung | Beispiel |
|-------------|--------------|----------|
| `element.textContent` | Setzt/holt den Textinhalt | `element.textContent = "Hallo Welt"` |
| `element.innerHTML` | Setzt/holt HTML-Inhalt | `element.innerHTML = "<strong>Fett</strong>"` |
| `element.setAttribute()` | Setzt ein Attribut | `element.setAttribute("href", "https://beispiel.de")` |
| `element.getAttribute()` | Holt ein Attribut | `element.getAttribute("href")` |

### Stile ändern
```javascript
element.style.color = "red";
element.style.backgroundColor = "#f0f0f0";
```

### Klassen manipulieren
```javascript
element.classList.add("neueKlasse");       // Klasse hinzufügen
element.classList.remove("alteKlasse");    // Klasse entfernen
element.classList.toggle("toggleKlasse");  // Klasse umschalten
```

---

## Events hinzufügen
```javascript
element.addEventListener("click", () => {
  console.log("Geklickt!");
});
```

---

## Elemente erstellen & einfügen
```javascript
// Element erstellen
const neuesElement = document.createElement("div");
neuesElement.textContent = "Ich bin neu!";

// Element einfügen
document.body.appendChild(neuesElement);  // Am Ende einfügen
parentElement.insertBefore(neuesElement, referenzElement); // Vor einem Element einfügen
```

---

## Elemente entfernen
```javascript
element.remove(); // Element selbst entfernen
parentElement.removeChild(element); // Kind-Element entfernen
```

---

## Übung
1. Selektiere alle `<p>`-Elemente auf der Seite und ändere ihre Textfarbe auf rot.
2. Erstelle einen Button, der beim Klick ein neues `<div>`-Element mit dem Text "Hallo!" einfügt.

---
**Tipp:** Nutze die Browser-DevTools (F12), um Elemente zu inspizieren und zu testen!
