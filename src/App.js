import './App.css';
import { use, useState } from 'react';
import axios from 'axios';

function App() {
  const [input, setinput] = useState({
    input: 0,
    Currency1: "USD",
    Currency2: "EUR",
    result: 0
   });
  const [load, setLoad] = useState(false);
  const [error, setError] = useState(null);
  const convert = () => {
    setLoad(true);
    axios.get(`https://api.frankfurter.app/latest?amount=${input.input}&from=${input.Currency1}&to=${input.Currency2}`)
      .then((response) => {
        setLoad(false);
       setinput({ ...input, result: response.data.rates[input.Currency2] });
       })
       .catch((error) => {
        setLoad(false);
        setError(error.message);
  
      });
  };

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh"}}>
      <div style={{display:"flex"}}>
        <input 
          onChange={(e)=>setinput({...input,input:e.target.value})} 
          value={input.input} 
          type="number"
        />
         <select 
          onChange={(e)=>setinput({...input,Currency1:e.target.value})} 
          value={input.Currency1}
         >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
      </div>

      <div style={{display:"flex",marginTop:"1.5vh",gap:"1vw"}}>
        <h2>Convert to</h2>
        <select 
          onChange={(e)=>setinput({...input,Currency2:e.target.value})} 
          value={input.Currency2}
         >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
      </div>

      <button 
        style={{padding:"0.8vw",cursor:"pointer",marginTop:"1.5vh",backgroundColor:"#0c0c13",border:"none",borderRadius:"5px",color:"white"}} 
        onClick={convert}
       >
        convert
      </button>
      
      {error && <h4 style={{color:"red"}}>{error}</h4>}
      {load && <h4>Loading...</h4>}

      <input style={{marginTop:"1.5vh"}} value={input.result} type="number" readOnly />
        {error && (
      
      <button 
        style={{padding:"0.8vw",cursor:"pointer",marginTop:"1.5vh",backgroundColor:"#0c0c13",border:"none",borderRadius:"5px",color:"white"}} 
        onClick={()=>window.location.reload()}
       >
        Retry 
      </button>


  )}

    </div>
  );
}

export default App;
