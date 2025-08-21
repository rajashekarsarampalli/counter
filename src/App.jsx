import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [dark, setDark] = useState(false);
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("count");
    const parsed = parseInt(saved, 10);
    return isNaN(parsed) ? 0 : parsed;
  });
  const [animate, setAnimate] = useState(false);

  function increment() {
    setCount(count + 1);
  }
  function decrement() {
    if (count !== 0) {
      setCount(count - 1);
    } else {
      alert("0 is the last");
    }
  }
  function reset() {
    setCount(0);
  }
  function Toggle() {
    setDark(prev => !prev);  // cleaner way
  }

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 200);
    return () => clearTimeout(timer);
  }, [count]);

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  return (
    <div className={`contain ${dark ? "dark" : "light"}`}>
      <div className='box'>
        <h1 className={`counter ${animate ? "animate" : ""}`}>{count}</h1>
        <div className="btns">
          <button className='btn-i' onClick={increment}>Increment</button>
          <button className="btn-d" onClick={decrement}>Decrement</button>
          <button className="btn-r" onClick={reset}>Reset</button>
          <button className='tog' onClick={Toggle}>Toggle Dark</button>
        </div>
      </div>
    </div>
  )
}

export default App

