import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter , setCounter] = useState(0);
  // let counter = 15;

  const addValue = ()=>{
  // console.log("Value Added", Math.random());
  console.log("clicked",counter);
  // setCounter(counter + 1);
  setCounter(prevcounter => prevcounter + 1);
  setCounter(prevcounter => prevcounter + 1);
  setCounter(prevcounter => prevcounter + 1);

  // counter = counter + 1;
  // setCounter(counter)
  } 

  const removeValue = () =>{
    if(counter >= 1){
      setCounter(counter-1);
    }
    else{
      counter = 0;
    }
  }

  return (
    <>
     <h1>Chai aur Code </h1>
     <h2>Counter Value: {counter}</h2>
     <button onClick={addValue}>Add Value {counter}</button>
     <br/>
     <button onClick={removeValue}>Remove Value {counter}</button>
     <p>footer {counter}</p>
    </>
  );
}

export default App
