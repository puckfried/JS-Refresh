function Liste(){
    
    const [todos,setTodos] = useState([
        { id: 1, text: "Einkaufen", completed: false },
        { id: 2, text: "JavaScript üben", completed: true },
        { id: 3, text: "Spazieren gehen", completed: false }
    ])

   function addToDos(todo){
    const myArray = [...todos, todo]
    setTodos(myArray)
   }

    return (
        <>
            <ul>
                {todos.map(item => <li>{item.text}</li>)}
            </ul>
        </>
    )
}