import React from 'react';
import ReactDOM from 'react-dom/client';
import Calculator from './Calculator';
import Button from './components/Button';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Calculator />
  </React.StrictMode>
);

function App() {
  return(
    <div>
      <span className="text-7xl antialiased font-serif font-light text-cyan-300 tracking-wide">
        This is a test
      </span>
      <Button text="Cick Here" onClick={()=>(alert("Clicked!"))}/>
      <Button text="Cick Here Again" color="#34e5eb"/>
      <Button text="round1" color="#34e5eb" type="circle"/>
    </div>
  )
}