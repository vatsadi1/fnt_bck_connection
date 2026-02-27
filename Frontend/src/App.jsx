 import React, { useEffect } from 'react'
 import axios from 'axios'
 function App() {

  const [jokes, setJoke] = React.useState([])

  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>{
      setJoke(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  })
   return (
     <div className='hero'>
       <h1>chai or code</h1>
       <p>{jokes.length}</p>

       {jokes.map((joke)=>(
        <div key={joke.id}> 
        <h3>{joke.name}</h3>
        <p>{joke.email}</p>
        </div>
       ))}
     </div>
   )
 }
 
 export default App
 