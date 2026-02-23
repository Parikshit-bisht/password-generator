import { useCallback, useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
const [length,setlength] = useState(7);
const [numallw,setnumallw] = useState(false);
const [charallw,setcharallw] = useState(false);
const [pass,setpass]= useState("");
const passRef= useRef(null);

const genpassw = useCallback( () => {
let pass="";
let str="ABCDEFGHIJKLMNOPQRUVWXYZabcdefghijklmnopqruvwxyz";

if(numallw) {
  str+= "1234567890";
}
if(charallw) {
  str+= "@#$%^&*~?";
}

for(let i=1 ; i<=length ; i++) {
let char = Math.floor(Math.random()*str.length+1);

pass += str.charAt(char);
}
setpass(pass);

},[length,numallw,charallw,setpass]);

useEffect(() => {
  genpassw()
},[length,numallw,charallw,genpassw])


const copyPassword = useCallback(()=> {
  if(!pass) return;
  navigator.clipboard.writeText(pass)
  passRef.current.focus();
  passRef.current.select();
},[pass])


  return (
    
      <div className='w-full max-w-md mx-auto rounded px-6 my-8 text-orange-500 bg-gray-600 py-4'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
         <div className='flex shadow rounded-lg overflow-hidden mb-4'>
         <input type="text"
         value={pass}
         placeholder='Password'
         className='w-full px-3 py-1 outline-none'
         readOnly
         />

         <button className='outline-none bg-blue-700 text-white px-3 py-0.5'
         onClick= {copyPassword}>Copy</button>
       

        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex item-center gap-x-1'>
            <input 
            type='range'
            min={6}
            max={100}
            value={length}
            ref={passRef}
            className='cursor-pointer'

            onChange={(e)=> {setlength(e.target.value)}}
            />

            <label>Length: {length}</label>

          </div>

          <div className='flex item-center gap-x-1'>
            <input 
            type='checkbox'
            checked={numallw}
           id="numberInput"

            onChange={()=> {setnumallw((prev) => !prev)}}
            />

            <label htmlFor='numberInput'>Numbers</label>

          </div>

          <div className='flex item-center gap-x-1'>
            <input 
            type='checkbox'
            checked={charallw}
           id="charInput"

            onChange={()=> {setcharallw((prev) => !prev)}}
            />
 
            <label htmlFor='charInput'>Character</label>

          </div>

          
          
        </div>

      <div className='flex justify-center mt-3' ><button className='outline-none bg-blue-700 text-white px-4 py-2 rounded-xl center'
      
       onClick={genpassw}>Generate password</button> </div>
      </div>
    
  )
}

export default App
