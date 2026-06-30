
import { useState } from 'react';
import './App.css';

function App() {
const  [count , setCount] = useState(0);
const Increase = () =>{
setCount(count +1)
}
const Reset = () =>{
setCount(0)
}
const decrease = () =>{
setCount(count -1)
}
  return (
    <div className="App">
      <h1 className="round">Counter{count}</h1>
    <button onClick={Increase}>Increase</button>
    <button onClick={Reset}>Reset</button>
    <button onClick={decrease}>decrease</button>
    </div>
  );
}

export default App;
