function Header({title, counter}){

    // Wie bekomme ich titel aus props
    // const title = props.title
    

    

    return (
       <header>
        <h1>{title}</h1>
        <ul>
          <li>Kontakt</li>
          <li>Bilder</li>
          <li>Counter: {counter}</li>
        </ul>
      </header>
    )
}

export default Header