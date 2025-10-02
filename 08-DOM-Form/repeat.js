async function loadData(){
    const res       = await fetch("https://jsonplaceholder.typicode.com/posts");
    const result    = await res.json();

    console.log(result)
    // Ein neuer Array aus result, enthält nur body und title als Objekt
    const newArr = result.map( (el) => ({body: el.body, title: el.title}))
    
    const likeReact = result.map( (el) => `<p>${el.body}</p>` )
    console.log(likeReact);

}

async function fuerSpaeter(){
    const res       = await fetch("https://jsonplaceholder.typicode.com/users");
    const result    = await res.json();

    // 1. versucht mit map einen Array aus Objekten der folgenden Form zu erstellen: {name: ..., city:..., companyName:...}
    // 2. versucht mit filter nach Namen der Firma, city etc. zu filtern

}

fuerSpaeter()