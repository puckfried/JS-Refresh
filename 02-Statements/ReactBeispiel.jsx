import React from 'react'

// In dieser React Komponente wird geschaut ob isLoggedIn wahr oder falsch ist und entsprechend etwas ausgegeben.
// Im return kann kein if-else-Statement stehen, daher muss mit ternary gearbeitet werden
export default function ReactBeispiel() {
  
    const isLoggedIn = true
  
    return (
        isLoggedIn ?
            <h1>Willkommen</h1> :
            
            <h1>Kein Zutritt</h1>
)
}
