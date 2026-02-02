import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function GeneratePassword(){
  const [Password,setPassword]=useState("")
  const [length,setlength] = useState(5);
  const [numberChanged,setnumberChanged]= useState(false);
  const [charChanged, setcharChanged] = useState(false);

  
  function passwordgenerate(){      
    let str="qwertyuiiopasdfghjklzxcvbnmABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(numberChanged)
      str+="123456789";
    
    if(charChanged)
      str+="~`@#$%^&*:;,<.>&/{}()-_+=";
    
    let pass=""
    for(let i=0;i<length;i++){
     pass+=str[Math.floor(Math.random()*str.length)]
    }
    setPassword(pass);
  }
  useEffect(()=>{
    passwordgenerate();
  },[length,numberChanged,charChanged])




  return (
    <div>
      <h1>{Password}</h1>

      <div className="second">
        <input type="range" min={5} max={50} value={length} onChange={(e)=>setlength(e.target.value)}/>
        <label>Length is:{length}</label>

        <input type="checkbox" defaultChecked={numberChanged} onChange={()=>setnumberChanged(!numberChanged)}></input>
        <label>Number</label>

        <input type="checkbox" defaultChecked={charChanged} onChange={()=>setcharChanged(!charChanged)}/>
        <label>character</label>
      </div>
    </div> 
  );
}

export default GeneratePassword
