
import { useEffect, useState } from 'react'
import './App.css'
import Cards from './Component/Cards/Cards';

function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log('Count Now', count);

    return () => {
      console.log("cleanup!");
    } 
  },[count])

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-5 p-4  m-2  lg:m-5">
        <h1 className="lg:text-5xl text-xl">Count:{count}</h1>
        <div className="flex flex-col lg:flex-row gap-2 lg:gap-6">
          <button
            className="btn bg-green-800 text-white p-2 rounded w-30"
            onClick={() => setCount(count + 1)}
          >
            Increment
          </button>
          <button
            className="btn bg-red-800 text-white p-2 rounded w-30"
            onClick={() => setCount(count - 1)}
            disabled={count === 0 ? true : false}
          >
            Decrement
          </button>
          <button
            className="btn bg-blue-800 text-white p-2 rounded w-30"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
      
     <Cards></Cards>
      
    </>
  );
}

export default App
