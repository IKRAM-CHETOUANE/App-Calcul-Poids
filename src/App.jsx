import { useState } from 'react'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [taille,setTaille] = useState(150)
  const [genre,setGenre] = useState("femme")
  const [poidstotal,setPoidstotal] = useState(0)
  const [message,setMessage] = useState("")
  const handleClick=()=>{
    setMessage("");
    setPoidstotal("0");
    const isValidRegEx=/^0$|^[1-9][0-9]*$/;
     if (!isValidRegEx.test(taille))
     {setMessage("Not a number");
      return;}
     if (genre==="femme")
     {setPoidstotal(taille-100-(taille-150)/2)}
     else{
      setPoidstotal(taille-100-(taille-150)/4)}
  };
  return (
    <>
    {message !== "" && <div className="alert alert-danger">{message}</div>}
     <form className='border p-4 border-dark rounded shadow-m'>
        <label  className="form-label mb-3 ">Taille en cm:</label>
        <input type="text" className="form-control" value={taille} onChange={(e) => setTaille(e.target.value)} />
        <label  className="form-label">Genre:</label>
        <select className="form-select" value={genre}
          onChange={(e) => setGenre(e.target.value)} >
          <option value="homme">Homme</option>
          <option value="femme">Femme</option>
        </select>
        <label className="form-label d-block ">Poids Ideal en KG:</label>
      {poidstotal !== 0 && (<input type="text" className="form-control alert alert-success" value={poidstotal} /> )}
         
        <button type="button" className="btn btn-primary "  onClick={handleClick}>Calculer</button>
    </form>
    </>
  )
}

export default App;
