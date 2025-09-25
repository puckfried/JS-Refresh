# JavaScript Funktionsarten Spickzettel

## **1. Funktionsdeklaration**
```javascript
function greet(name) {
    return `Hello, ${name}!`;
}
```

### **Eigenschaften:**
- **Hoisting:** Vollständig an den Anfang des Scopes verschoben (kann vor der Definition aufgerufen werden).
- **Benennung:** Muss immer einen Namen haben.
- **`this`:** Dynamisch gebunden, abhängig davon, wie die Funktion aufgerufen wird.

### **Vor- und Nachteile:**
| Vorteile                            | Nachteile                         |
|-------------------------------------|-----------------------------------|
| Klar und einfach zu lesen.          | Weniger flexibel als Ausdrücke.  |
| Ideal für wiederverwendbare Funktionen. | Kann nicht anonym sein.           |
| Hoisting erlaubt flexible Platzierung. |                                   |

### **Anwendungsfälle:**
- Wiederverwendbare benannte Funktionen.
- Größere oder zentrale Funktionen im Code.

---

## **2. Funktionsausdruck**
```javascript
const greet = function(name) {
    return `Hello, ${name}!`;
};
```

### **Eigenschaften:**
- **Hoisting:** Nicht vorhanden. Muss vor der Verwendung definiert sein.
- **Benennung:** Kann anonym oder benannt sein (für Rekursion oder Debugging).
- **`this`:** Dynamisch gebunden, abhängig vom Aufruf.

### **Vor- und Nachteile:**
| Vorteile                            | Nachteile                         |
|-------------------------------------|-----------------------------------|
| Kann anonym oder benannt sein.      | Kein Hoisting, weniger flexibel. |
| Sehr gut für Closures und dynamische Zuweisungen. | Schwerer zu debuggen, wenn anonym. |

### **Anwendungsfälle:**
- Funktionen, die Variablen zugewiesen werden.
- Dynamisch erstellte Funktionen.
- Callback-Funktionen.

---

## **3. Pfeilfunktion (Arrow Function)**
```javascript
const greet = (name) => `Hello, ${name}!`;
```

### **Eigenschaften:**
- **Hoisting:** Nicht vorhanden. Muss vor der Verwendung definiert sein.
- **Benennung:** Immer anonym.
- **`this`:** Lexikalisch gebunden (erbt `this` aus dem äußeren Kontext).
- **Syntax:** Kürzer und prägnanter, besonders für kleine Funktionen.

### **Vor- und Nachteile:**
| Vorteile                            | Nachteile                         |
|-------------------------------------|-----------------------------------|
| Kürzere und lesbarere Syntax.       | Kein eigenes `this`.             |
| Ideal für Callbacks und funktionale Programmierung. | Nicht geeignet für Methoden, die ein dynamisches `this` benötigen. |
| Kompakt für einfache Operationen.   | Kann nicht mit `new` aufgerufen werden. |

### **Anwendungsfälle:**
- Callbacks (z. B. in `map`, `filter`, `forEach`).
- Funktionen ohne eigenes `this` (z. B. in Klassenmethoden oder Closures).
- Kleine und kompakte Logik.

---

## **Vergleichstabelle**

| Eigenschaft         | Funktionsdeklaration           | Funktionsausdruck           | Pfeilfunktion                |
|---------------------|--------------------------------|-----------------------------|------------------------------|
| **Hoisting**        | Ja                             | Nein                        | Nein                         |
| **Benennung**       | Erforderlich                   | Optional (anonym oder benannt) | Immer anonym                 |
| **`this`-Bindung**  | Dynamisch                      | Dynamisch                   | Lexikalisch (aus äußerem Scope) |
| **Flexibilität**    | Für globale und wiederverwendbare Funktionen | Dynamische und flexible Zuweisungen | Kurze Syntax, kein eigenes `this` |
| **Syntax**          | Lang und klassisch             | Mittel                      | Kurz und modern              |

---
